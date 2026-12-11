/**
 * Lead da conversa de 30 minutos (formulário de /contato, dez/2026).
 *
 * Quatro campos: nome, empresa e WhatsApp obrigatórios, e uma frase opcional
 * sobre como a empresa vende hoje. Não pede e-mail: a conversa é combinada
 * pelo WhatsApp. O segmento vem da página de origem (`?seg=`), o local do
 * botão vem de `?cta=`.
 *
 * O formulário de fykos.com.br/acesso continua usando o payload antigo, de
 * lib/lead-aderencia.ts. A rota /api/contact aceita os dois.
 *
 * Sem imports com alias: roda no Next e no `node --test`.
 */
import { SEGMENTOS_CTA, type SegmentoCta } from './cta.ts';
import { escaparHtml } from './lead-aderencia.ts';

export const MENSAGEM_MAX = 600;

const CHAVES_UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;
type ChaveUtm = (typeof CHAVES_UTM)[number];

export interface LeadConversa {
  nome: string;
  empresa: string;
  /** Só dígitos, com DDD: 10 ou 11 números. */
  whatsapp: string;
  mensagem: string;
  segmento: SegmentoCta;
  origem: 'dexi';
  cta: string;
  pagina: string;
  utm: Partial<Record<ChaveUtm, string>>;
  eventId: string;
}

export type CampoLead = 'nome' | 'empresa' | 'whatsapp';

export type ResultadoLeadConversa =
  | { ok: true; lead: LeadConversa }
  | { ok: false; erro: string; campo?: CampoLead };

function texto(valor: unknown, max: number): string {
  if (typeof valor !== 'string' && typeof valor !== 'number') return '';
  return String(valor).trim().slice(0, max);
}

function slug(valor: unknown, max: number): string {
  return texto(valor, 200)
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, max);
}

function ehObjeto(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === 'object' && valor !== null && !Array.isArray(valor);
}

/**
 * Dígitos do WhatsApp com DDD, sem o 55 do país. Aceita celular com ou sem o
 * 9 inicial (11 ou 10 dígitos). Devolve '' quando não é um número brasileiro
 * com DDD.
 */
export function digitosWhatsApp(valor: unknown): string {
  let digitos = texto(valor, 40).replace(/\D/g, '');
  if (digitos.length > 11 && digitos.startsWith('55')) digitos = digitos.slice(2);
  if (digitos.length !== 10 && digitos.length !== 11) return '';
  // DDD brasileiro não começa com 0.
  if (digitos.startsWith('0')) return '';
  return digitos;
}

/** Máscara (00) 00000-0000 aplicada enquanto a pessoa digita. */
export function mascaraWhatsApp(valor: string): string {
  let d = valor.replace(/\D/g, '');
  if (d.length > 11 && d.startsWith('55')) d = d.slice(2);
  d = d.slice(0, 11);
  if (d.length === 0) return '';
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export function validarLeadConversa(corpo: unknown): ResultadoLeadConversa {
  if (!ehObjeto(corpo)) return { ok: false, erro: 'Requisição inválida.' };
  // Campo-isca: fica escondido no formulário, então só robô preenche.
  if (texto(corpo.website, 200)) return { ok: false, erro: 'Requisição inválida.' };

  const utmBruto: Record<string, unknown> = ehObjeto(corpo.utm) ? corpo.utm : {};
  const utm: LeadConversa['utm'] = {};
  for (const chave of CHAVES_UTM) {
    const valor = texto(utmBruto[chave], 100);
    if (valor) utm[chave] = valor;
  }

  const segmentoBruto = texto(corpo.segmento, 30);
  const lead: LeadConversa = {
    nome: texto(corpo.nome, 100),
    empresa: texto(corpo.empresa, 200),
    whatsapp: digitosWhatsApp(corpo.whatsapp),
    mensagem: texto(corpo.mensagem, MENSAGEM_MAX),
    segmento: SEGMENTOS_CTA.find((s) => s === segmentoBruto) ?? 'geral',
    origem: 'dexi',
    cta: slug(corpo.cta, 60) || 'direto',
    pagina: texto(corpo.pagina, 300),
    utm,
    eventId: texto(corpo.eventId, 100),
  };

  if (!lead.nome) return { ok: false, erro: 'Informe o seu nome.', campo: 'nome' };
  if (!lead.empresa) return { ok: false, erro: 'Informe a empresa.', campo: 'empresa' };
  if (!lead.whatsapp) {
    return { ok: false, erro: 'Informe um WhatsApp com DDD, como (34) 99999-0000.', campo: 'whatsapp' };
  }
  return { ok: true, lead };
}

const ROTULO_SEGMENTO: Record<SegmentoCta, string> = {
  geral: 'Geral',
  automotivo: 'Concessionárias',
  construtoras: 'Construtoras e incorporadoras',
  clinicas: 'Clínicas',
};

export function rotuloSegmento(seg: SegmentoCta): string {
  return ROTULO_SEGMENTO[seg];
}

function utmEmTexto(utm: LeadConversa['utm']): string {
  return Object.entries(utm)
    .map(([chave, valor]) => `${chave}=${valor}`)
    .join('; ');
}

/** Texto único com o que a pessoa escreveu e de onde veio (banco e Supabase). */
export function resumoDoLead(lead: LeadConversa): string {
  const linhas = [
    '[Conversa de 30 minutos]',
    `Como vende hoje: ${lead.mensagem || 'Não escreveu'}`,
    `Segmento da página: ${rotuloSegmento(lead.segmento)}`,
    `Origem: dexidigital.com.br · CTA: ${lead.cta}`,
  ];
  if (lead.pagina) linhas.push(`Página: ${lead.pagina}`);
  const utm = utmEmTexto(lead.utm);
  if (utm) linhas.push(`UTM: ${utm}`);
  return linhas.join('\n');
}

/** Assunto e HTML do aviso que vai para a Lorrayne. */
export function montarEmailConversa(lead: LeadConversa, quando: Date): { subject: string; html: string } {
  const data = quando.toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });
  const linhas: [string, string][] = [
    ['Nome', lead.nome],
    ['Empresa', lead.empresa],
    ['WhatsApp', mascaraWhatsApp(lead.whatsapp)],
    ['Como vende hoje', lead.mensagem || 'Não escreveu'],
    ['Segmento da página', rotuloSegmento(lead.segmento)],
    ['Botão clicado', lead.cta],
    ['Página', lead.pagina || 'Não informada'],
    ['UTM', utmEmTexto(lead.utm) || 'Sem UTM'],
    ['Recebido em', data],
  ];
  const tabela = linhas
    .map(
      ([campo, valor]) => `
      <tr>
        <td style="padding: 8px 0; border-bottom: 1px solid #eee; font-weight: 600; width: 35%; vertical-align: top;">${campo}:</td>
        <td style="padding: 8px 0; border-bottom: 1px solid #eee;">${escaparHtml(valor).replace(/\r?\n/g, '<br>')}</td>
      </tr>`,
    )
    .join('');

  return {
    subject: `Conversa de 30 minutos: ${lead.nome} (${lead.empresa})`,
    html: `<!DOCTYPE html>
<html>
<body style="font-family: 'Segoe UI', sans-serif; padding: 20px; max-width: 600px; margin: 0 auto;">
  <div style="background: #16213e; padding: 25px; border-radius: 12px 12px 0 0;">
    <h1 style="color: #fff; margin: 0; font-size: 20px;">Novo pedido de conversa de 30 minutos</h1>
  </div>
  <div style="background: #fff; padding: 25px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 12px 12px;">
    <table style="width: 100%; border-collapse: collapse;">${tabela}
    </table>
    <p style="margin: 25px 0 0;">
      <a href="https://api.whatsapp.com/send?phone=55${lead.whatsapp}" style="display: inline-block; background: #25D366; color: #fff; padding: 10px 20px; border-radius: 6px; text-decoration: none; font-weight: 600;">Chamar no WhatsApp</a>
    </p>
  </div>
</body>
</html>`,
  };
}
