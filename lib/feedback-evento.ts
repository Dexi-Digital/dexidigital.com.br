/**
 * Formulário da página /ai-festival: quem esteve no evento deixa nome,
 * empresa, telefone e o que achou. A resposta vira um e-mail para a caixa
 * interna (app/api/ai-festival/route.ts).
 *
 * Não vai para a tabela `leads` do Supabase: o formulário não pede e-mail, e
 * a coluna `email` é obrigatória lá. Por isso a rota só responde sucesso
 * depois que o envio do e-mail deu certo.
 *
 * Sem imports com alias: roda no Next e no `node --test`.
 */
import { escaparHtml } from './lead-aderencia.ts';

export interface FeedbackEvento {
  nome: string;
  empresa: string;
  telefone: string;
  feedback: string;
  pagina: string;
}

export type ResultadoFeedback =
  | { ok: true; feedback: FeedbackEvento }
  | { ok: false; erro: string };

export const FEEDBACK_MAX = 2000;

// Com DDD (10 ou 11 dígitos) ou já com o código do país; "+" só no começo.
const TELEFONE = /^\+?\d{10,15}$/;

function ehObjeto(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === 'object' && valor !== null && !Array.isArray(valor);
}

/** Uma linha só: nome e empresa vão para o assunto do e-mail. */
function linha(valor: unknown, max: number): string {
  if (typeof valor !== 'string') return '';
  return valor.replace(/\s+/g, ' ').trim().slice(0, max);
}

export function validarFeedbackEvento(corpo: unknown): ResultadoFeedback {
  if (!ehObjeto(corpo)) return { ok: false, erro: 'Requisição inválida.' };

  // Campo-isca: invisível para quem preenche o formulário, robôs costumam preencher.
  if (typeof corpo.site === 'string' && corpo.site.trim()) {
    return { ok: false, erro: 'Requisição inválida.' };
  }

  const feedback: FeedbackEvento = {
    nome: linha(corpo.nome, 100),
    empresa: linha(corpo.empresa, 200),
    telefone: linha(corpo.telefone, 25),
    feedback: typeof corpo.feedback === 'string' ? corpo.feedback.trim().slice(0, FEEDBACK_MAX) : '',
    pagina: linha(corpo.pagina, 300),
  };

  if (!feedback.nome || !feedback.empresa || !feedback.telefone) {
    return { ok: false, erro: 'Preencha nome, empresa e telefone.' };
  }
  if (!TELEFONE.test(feedback.telefone.replace(/[\s\-().]/g, ''))) {
    return { ok: false, erro: 'Informe um telefone com DDD.' };
  }

  return { ok: true, feedback };
}

/** Número para o link do WhatsApp: telefone brasileiro sem código do país ganha o 55. */
export function telefoneParaWhatsApp(telefone: string): string {
  const digitos = telefone.replace(/\D/g, '');
  return digitos.length === 10 || digitos.length === 11 ? `55${digitos}` : digitos;
}

/** Assunto e corpo do aviso interno. `quando` já vem formatado. */
export function montarEmailFeedback(f: FeedbackEvento, quando: string): { subject: string; html: string } {
  const linhas: [string, string][] = [
    ['Nome', escaparHtml(f.nome)],
    ['Empresa', escaparHtml(f.empresa)],
    ['Telefone', escaparHtml(f.telefone)],
    ['Feedback do evento', f.feedback ? escaparHtml(f.feedback).replace(/\r?\n/g, '<br>') : 'Não escreveu'],
    ['Enviado em', escaparHtml(quando)],
    ...(f.pagina ? ([['Página', escaparHtml(f.pagina)]] as [string, string][]) : []),
  ];
  const tabela = linhas
    .map(
      ([campo, valor]) => `
      <tr>
        <td style="padding: 8px 12px 8px 0; border-bottom: 1px solid #eee; font-weight: 600; width: 35%; vertical-align: top;">${campo}:</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #eee;">${valor}</td>
      </tr>`,
    )
    .join('');

  return {
    subject: `AI Festival: ${f.nome} (${f.empresa})`,
    html: `
<!DOCTYPE html>
<html>
<body style="font-family: 'Segoe UI', sans-serif; padding: 20px; max-width: 600px; margin: 0 auto;">
  <div style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); padding: 25px; border-radius: 12px 12px 0 0;">
    <h1 style="color: #fff; margin: 0; font-size: 20px;">Nova resposta da página do AI Festival</h1>
  </div>

  <div style="background: #fff; padding: 25px; border: 1px solid #e5e7eb; border-top: none;">
    <table style="width: 100%; border-collapse: collapse;">${tabela}
    </table>

    <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 25px 0;">

    <a href="https://api.whatsapp.com/send?phone=${telefoneParaWhatsApp(f.telefone)}" style="display: inline-block; background: #25D366; color: #fff; padding: 10px 20px; border-radius: 6px; text-decoration: none; font-weight: 500;">Abrir conversa no WhatsApp</a>
  </div>

  <div style="background: #f8fafc; padding: 15px; border-radius: 0 0 12px 12px; text-align: center; font-size: 12px; color: #6b7280;">
    <p style="margin: 0;">Dexi Digital, formulário de dexidigital.com.br/ai-festival</p>
  </div>
</body>
</html>
    `,
  };
}
