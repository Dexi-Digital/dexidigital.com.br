/**
 * CTA único do site (reposicionamento de dez/2026).
 *
 * Existe uma ação só em todo o site: "Descobrir onde a IA vende na minha
 * empresa", que leva ao formulário de /contato e à conversa de 30 minutos com
 * a Lorrayne. Rótulo, destino, parâmetros de rastreio e mensagem do WhatsApp
 * saem daqui, para nenhuma página inventar um botão concorrente.
 *
 * Sem imports com alias: roda no Next e no `node --test`.
 */

export const SEGMENTOS_CTA = ['geral', 'automotivo', 'construtoras', 'clinicas'] as const;
export type SegmentoCta = (typeof SEGMENTOS_CTA)[number];

/** Onde o botão está na página. Vai em `?cta=` e em `cta_location` no GA. */
export const LOCAIS_CTA = [
  'header',
  'hero',
  'portas',
  'prova',
  'quem-conduz',
  'cta-final',
  'footer',
  // Barra inferior do celular (handoff mobile, 11/12/2026). O mesmo valor vai
  // em `?cta=` e em `cta_location`.
  'bar_mobile',
  'whatsapp-flutuante',
  'blog-fim-post',
  // Link "Outro segmento?" abaixo das portas da home.
  'home_outro_segmento',
] as const;
export type LocalCta = (typeof LOCAIS_CTA)[number];

/** Em páginas de perfil de grupo automotivo o rótulo fala "no meu grupo". */
export type VarianteCta = 'grupo';

const COMPLEMENTO: Record<SegmentoCta, string> = {
  geral: 'na minha empresa',
  automotivo: 'na minha loja',
  construtoras: 'na minha incorporadora',
  clinicas: 'na minha clínica',
};

const BASE_ROTULO = 'Descobrir onde a IA vende';

/** Versão curta: só no botão do header (e no menu) e na barra inferior do celular. */
export const ROTULO_CTA_CURTO = BASE_ROTULO;

// "Se não fizer sentido, ela diz." substituiu "Sem compromisso." com aprovação
// da Lorrayne em 11/12/2026 (handoff mobile, 10.14).
export const MICROTEXTO_CTA =
  '30 minutos com a Lorrayne Paraiso, CTO da Dexi Digital. Se não fizer sentido, ela diz.';

function complemento(seg: SegmentoCta, variante?: VarianteCta): string {
  return variante === 'grupo' ? 'no meu grupo' : COMPLEMENTO[seg];
}

export function rotuloCta(seg: SegmentoCta = 'geral', variante?: VarianteCta): string {
  return `${BASE_ROTULO} ${complemento(seg, variante)}`;
}

export function hrefCta(local: LocalCta, seg: SegmentoCta = 'geral'): string {
  return `/contato?cta=${local}&seg=${seg}`;
}

/** Mensagem pré-preenchida do WhatsApp: a mesma em todo o site, só muda o complemento. */
export function mensagemWhatsApp(seg: SegmentoCta = 'geral'): string {
  return `Olá! Quero descobrir onde a IA vende ${COMPLEMENTO[seg]}.`;
}

export function ehSegmentoCta(valor: unknown): valor is SegmentoCta {
  return typeof valor === 'string' && (SEGMENTOS_CTA as readonly string[]).includes(valor);
}

// Páginas de tema (uma URL de primeiro nível por tema): segmento do CTA de cada uma.
const TEMAS_CONSTRUTORAS = [
  'atribuicao-de-lead',
  'carteira-incorporadora',
  'ciclo-longo-imobiliario',
  'indice-vgv',
  'lead-de-lancamento',
  'crm-imobiliario',
];
const TEMAS_CLINICAS = [
  'ia-para-clinicas',
  'lead-de-clinica',
  'ocupacao-de-agenda',
  'precificacao-clinica',
  'publicidade-medica',
  'recompra-clinica',
];
const TEMAS_AUTOMOTIVO = [
  'base-morta-de-leads',
  'ia-sobre-crm',
  'indice-vazamento-receita',
  'tempo-de-resposta-lead',
  'vazamento-de-receita',
  'venda-alto-ticket',
];
const PREFIXOS_AUTOMOTIVO = [
  'automotivo',
  'setores',
  'solucoes',
  'comparativo',
  'integracoes',
  'guias',
  'glossario-ia-automotiva',
];

/**
 * Segmento de uma página pelo caminho. Usado onde o botão é global (header,
 * botão fixo do celular, WhatsApp flutuante) e não recebe o segmento por prop.
 */
export function segmentoDoCaminho(pathname: string | null | undefined): SegmentoCta {
  const primeiro = (pathname ?? '').split('?')[0].split('/').filter(Boolean)[0] ?? '';
  if (primeiro === 'construtoras' || TEMAS_CONSTRUTORAS.includes(primeiro)) return 'construtoras';
  if (primeiro === 'clinicas' || TEMAS_CLINICAS.includes(primeiro)) return 'clinicas';
  if (PREFIXOS_AUTOMOTIVO.includes(primeiro) || TEMAS_AUTOMOTIVO.includes(primeiro)) return 'automotivo';
  return 'geral';
}
