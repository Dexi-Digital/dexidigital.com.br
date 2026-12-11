import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { checkRateLimit, getClientIP, RATE_LIMITS } from '@/lib/rate-limit';
import { sendOpenAIAdsConversion } from '@/lib/openai-ads';
import {
  validarLeadAderencia,
  montarRegistroLead,
  cabecalhosCors,
  escaparHtml,
  rotulo,
  dominioDaOrigem,
  abaixoDoMinimo,
  SEGMENTOS,
  TAMANHOS_OPERACAO,
  DESAFIOS,
  FATURAMENTO_ANUAL,
  type LeadAderencia,
} from '@/lib/lead-aderencia';
import { validarLeadConversa, resumoDoLead, montarEmailConversa, mascaraWhatsApp } from '@/lib/lead-conversa';
import { salvarLead, marcarLeadAvisado, type NovoLead } from '@/lib/leads-db';

const isDev = process.env.NODE_ENV !== 'production';

const FROM_EMAIL = process.env.EMAIL_FROM || 'Dexi Digital <contato@dexidigital.com.br>';
const INTERNAL_EMAIL = process.env.INTERNAL_NOTIFICATION_EMAIL || 'contato@dexidigital.com.br';

// Preflight do formulário de fykos.com.br/acesso, que envia de outro domínio.
export function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 204,
    headers: cabecalhosCors(request.headers.get('origin'), isDev),
  });
}

interface RegistroSupabase {
  name: string;
  email: string;
  company: string;
  phone: string | null;
  service: string;
  message: string;
  status: 'new';
  source: string;
}

/**
 * Recebe dois formatos:
 * - o formulário de /contato (nome, empresa, WhatsApp e uma frase), de dez/2026;
 * - o payload antigo da conversa de aderência, que fykos.com.br/acesso ainda envia.
 *
 * O lead é gravado primeiro no banco interno (data/leads.db). Supabase e
 * e-mail são avisos a mais: se um deles falhar ou não estiver configurado, o
 * pedido não se perde e a pessoa não vê erro.
 */
export async function POST(request: NextRequest) {
  const cors = cabecalhosCors(request.headers.get('origin'), isDev);
  const responder = (corpo: object, status: number, extra: Record<string, string> = {}) =>
    NextResponse.json(corpo, { status, headers: { ...cors, ...extra } });

  try {
    const clientIP = getClientIP(request);
    const rateLimitResult = checkRateLimit(clientIP, RATE_LIMITS.contactForm);

    if (!rateLimitResult.success) {
      return responder({ error: 'Muitas requisições. Por favor, aguarde alguns minutos.' }, 429, {
        'Retry-After': String(rateLimitResult.resetIn),
        'X-RateLimit-Remaining': '0',
      });
    }

    let corpo: unknown;
    try {
      corpo = await request.json();
    } catch {
      return responder({ error: 'Requisição inválida.' }, 400);
    }

    const bruto = (typeof corpo === 'object' && corpo !== null ? corpo : {}) as Record<string, unknown>;
    const formatoAntigo =
      bruto.origem === 'fykos' || (typeof bruto.cargo === 'string' && bruto.cargo.trim() !== '');

    let novoLead: NovoLead;
    let registroSupabase: RegistroSupabase;
    let email: { subject: string; html: string };
    let eventId = '';

    if (formatoAntigo) {
      const resultado = validarLeadAderencia(corpo);
      if (!resultado.ok) return responder({ error: resultado.erro }, 400);
      const { lead } = resultado;
      const registro = montarRegistroLead(lead);
      registroSupabase = registro;
      novoLead = {
        tipo: 'aderencia',
        origem: dominioDaOrigem(lead.origem),
        nome: lead.nome,
        empresa: lead.empresa,
        whatsapp: lead.whatsapp,
        email: lead.email,
        resumo: registro.message,
        segmento: lead.segmento,
        cta: lead.cta,
        pagina: lead.pagina,
      };
      email = montarEmailAderencia(lead);
      eventId = lead.eventId;
    } else {
      const resultado = validarLeadConversa(corpo);
      if (!resultado.ok) return responder({ error: resultado.erro, campo: resultado.campo }, 400);
      const { lead } = resultado;
      const resumo = resumoDoLead(lead);
      novoLead = {
        tipo: 'conversa',
        origem: 'dexidigital.com.br',
        nome: lead.nome,
        empresa: lead.empresa,
        whatsapp: mascaraWhatsApp(lead.whatsapp),
        email: '',
        resumo,
        segmento: lead.segmento,
        cta: lead.cta,
        pagina: lead.pagina,
      };
      registroSupabase = {
        name: lead.nome,
        // A tabela exige e-mail e o formulário novo não pede: fica vazio.
        email: '',
        company: lead.empresa,
        phone: mascaraWhatsApp(lead.whatsapp),
        service: 'Conversa de 30 minutos',
        message: resumo,
        status: 'new',
        source: 'website_contact_form',
      };
      email = montarEmailConversa(lead, new Date());
      eventId = lead.eventId;
    }

    // 1) Banco interno: é o que garante que o lead não se perde.
    let idInterno: number | null = null;
    try {
      idInterno = salvarLead(novoLead);
    } catch (error) {
      console.error('Lead: falha ao gravar no banco interno:', error);
    }

    // 2) Supabase, quando configurado. 3) Aviso por e-mail, quando há chave.
    const [noSupabase, avisado] = await Promise.all([gravarNoSupabase(registroSupabase), avisarPorEmail(email)]);

    if (idInterno === null && !noSupabase && !avisado) {
      return responder({ error: 'Erro ao salvar contato' }, 500);
    }
    if (idInterno !== null && avisado) {
      try {
        marcarLeadAvisado(idInterno);
      } catch (error) {
        console.error('Lead: falha ao marcar aviso enviado:', error);
      }
    }

    // Conversão no servidor (não bloqueia a resposta).
    if (eventId) {
      sendOpenAIAdsConversion({
        eventId,
        sourceUrl: request.headers.get('referer') || `${process.env.NEXT_PUBLIC_SITE_URL}/contato`,
      }).catch(console.error);
    }

    return responder({ success: true }, 200);
  } catch (error) {
    console.error('Contact form error:', error);
    return responder({ error: 'Erro interno do servidor' }, 500);
  }
}

async function gravarNoSupabase(registro: RegistroSupabase): Promise<boolean> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const chave = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !chave) return false;
  try {
    const supabase = createClient(url, chave);
    const { error } = await supabase.from('leads').insert([registro]);
    if (error) {
      console.error('Lead: erro do Supabase:', error);
      return false;
    }
    return true;
  } catch (error) {
    console.error('Lead: falha ao gravar no Supabase:', error);
    return false;
  }
}

async function avisarPorEmail({ subject, html }: { subject: string; html: string }): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn('Lead: RESEND_API_KEY não configurada, aviso por e-mail não enviado.');
    return false;
  }
  try {
    const { error } = await new Resend(apiKey).emails.send({ from: FROM_EMAIL, to: INTERNAL_EMAIL, subject, html });
    if (error) {
      console.error('Lead: erro do Resend:', error);
      return false;
    }
    return true;
  } catch (error) {
    console.error('Lead: falha ao enviar o aviso por e-mail:', error);
    return false;
  }
}

/** Aviso do payload antigo (fykos.com.br/acesso). */
function montarEmailAderencia(lead: LeadAderencia): { subject: string; html: string } {
  const origem = dominioDaOrigem(lead.origem);
  const linhas: [string, string][] = [
    ['Nome', lead.nome],
    ['Cargo', lead.cargo],
    ['Empresa', lead.empresa],
    ['E-mail', lead.email],
    ['WhatsApp', lead.whatsapp || 'Não informado'],
    ['Segmento', rotulo(SEGMENTOS, lead.segmento)],
    ['Tamanho da operação', rotulo(TAMANHOS_OPERACAO, lead.tamanhoOperacao)],
    ['Desafio mais relevante', rotulo(DESAFIOS, lead.desafio)],
    ['CRM', lead.crm || 'Não informado'],
    ['Site', lead.site || 'Não informado'],
    ['Faturamento anual', lead.faturamento ? rotulo(FATURAMENTO_ANUAL, lead.faturamento) : 'Não informado'],
    ['Origem', `${origem} · CTA ${lead.cta}`],
  ];
  const tipo = lead.cta.startsWith('agentic-commerce') ? 'Diagnóstico de prontidão' : 'Pedido de conversa';
  const prefixo = abaixoDoMinimo(lead.faturamento) ? '[Abaixo do perfil] ' : '';
  const tabela = linhas
    .map(
      ([campo, valor]) => `
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #eee; font-weight: 600; width: 35%;">${campo}:</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #eee;">${escaparHtml(valor)}</td>
      </tr>`,
    )
    .join('');
  const telefone = lead.whatsapp.replace(/\D/g, '');

  return {
    subject: `${prefixo}${tipo}: ${lead.empresa} (${origem})`,
    html: `<!DOCTYPE html>
<html>
<body style="font-family: 'Segoe UI', sans-serif; padding: 20px; max-width: 600px; margin: 0 auto;">
  <div style="background: #16213e; padding: 25px; border-radius: 12px 12px 0 0;">
    <h1 style="color: #fff; margin: 0; font-size: 20px;">Novo pedido de conversa (${escaparHtml(origem)})</h1>
  </div>
  <div style="background: #fff; padding: 25px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 12px 12px;">
    <table style="width: 100%; border-collapse: collapse;">${tabela}
    </table>
    <p style="margin: 25px 0 0;">
      <a href="mailto:${escaparHtml(lead.email)}" style="display: inline-block; background: #16213e; color: #fff; padding: 10px 20px; border-radius: 6px; text-decoration: none; font-weight: 500;">Responder por e-mail</a>
      ${telefone ? `<a href="https://api.whatsapp.com/send?phone=${telefone}" style="display: inline-block; background: #25D366; color: #fff; padding: 10px 20px; border-radius: 6px; text-decoration: none; font-weight: 500;">WhatsApp</a>` : ''}
    </p>
  </div>
</body>
</html>`,
  };
}
