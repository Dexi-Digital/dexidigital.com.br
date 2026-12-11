import type { SegmentoCta } from './cta.ts';

export interface Pillar {
  slug: string;
  /** H1 da página e rótulo do tema nas listas. */
  title: string;
  /** Frase de abertura da página, abaixo do H1. */
  description: string;
  vertical: string;
  cluster: string;
  /** <title> da página, sem " | Dexi Digital" (lib/seo/meta.ts põe quando cabe). */
  metaTitle?: string;
  /** Meta description, entre 110 e 155 caracteres. */
  metaDescription?: string;
  /**
   * Página com menos de 250 palavras: fica com noindex, follow e fora do
   * sitemap até o tema ter 3 ou mais artigos (reposicionamento de dez/2026).
   */
  noindex?: boolean;
}

// Um pilar por cluster do calendário editorial (18 no total, 6 por
// vertical). Cada post satélite gerado pela automação (Faixa B) linka
// pra cá. A âncora completa de cada cluster (Faixa A, dado proprietário)
// ainda é escrita humana, essas páginas funcionam como hub, agregando os
// satélites já publicados, até a âncora de verdade existir.
export const PILLARS: Pillar[] = [
  // Automotivo
  {
    slug: 'base-morta-de-leads',
    title: 'Base morta de leads: o que fazer com quem não comprou',
    description: 'Como reativar e extrair receita da sua base de leads antigos no setor automotivo.',
    vertical: 'Automotivo',
    cluster: '1. Base morta e reativação',
    metaTitle: 'O que fazer com leads antigos de loja',
    metaDescription:
      'Leads antigos de concessionária ainda valem conversa? Veja como retomar quem não comprou sem parecer spam e onde a IA ajuda a levar o cliente à loja.',
  },
  {
    slug: 'vazamento-de-receita',
    title: 'Vazamento de receita no funil comercial',
    description: 'Os pontos onde o funil automotivo perde dinheiro entre marketing e venda.',
    vertical: 'Automotivo',
    cluster: '2. Vazamento no funil',
    metaTitle: 'Onde o funil perde dinheiro até a venda',
    metaDescription:
      'Os pontos em que o funil automotivo perde dinheiro entre o marketing e a venda e onde a IA ajuda a recuperar cada etapa. Artigos da Dexi Digital.',
  },
  {
    slug: 'tempo-de-resposta-lead',
    title: 'Velocidade de resposta e o custo de demorar',
    description: 'O impacto do tempo de resposta a leads na conversão de concessionárias.',
    vertical: 'Automotivo',
    cluster: '3. Velocidade de resposta e SLA',
    metaTitle: 'Tempo de resposta ao lead: o custo de demorar',
    metaDescription:
      'O impacto do tempo de resposta na conversão de leads de concessionária e onde a IA ajuda a atender a tempo, com contexto para o vendedor.',
  },
  {
    slug: 'ia-sobre-crm',
    title: 'IA sobre o CRM que você já usa',
    description: 'Como adicionar inteligência artificial sobre o CRM que a concessionária já usa.',
    vertical: 'Automotivo',
    cluster: '4. IA sobre CRM sem migração',
    metaTitle: 'IA sobre o CRM que você já usa',
    metaDescription:
      'Como adicionar IA sobre o CRM que a concessionária já usa, sem migrar de sistema, e decidir primeiro onde ela chega mais perto da venda.',
  },
  {
    slug: 'venda-alto-ticket',
    title: 'Alto ticket e seminovos: como chegar ao fechamento',
    description: 'Como conduzir vendas de alto ticket e seminovos até o fechamento.',
    vertical: 'Automotivo',
    cluster: '5. Alto ticket e seminovos',
    metaTitle: 'Alto ticket e seminovos: chegar ao fechamento',
    metaDescription:
      'Como conduzir vendas de alto ticket e de seminovos até o fechamento, com contexto para o vendedor e acompanhamento do cliente ao longo da jornada.',
  },
  {
    slug: 'indice-vazamento-receita',
    title: 'Previsibilidade de receita e pós-venda no automotivo',
    description: 'Onde a receita do grupo automotivo fica imprevisível, da venda ao pós-venda.',
    vertical: 'Automotivo',
    cluster: '6. Previsibilidade e pós-venda',
    metaTitle: 'Receita imprevisível no automotivo',
    metaDescription:
      'Onde a receita do grupo automotivo fica imprevisível, da venda ao pós-venda, e onde a IA ajuda a fechar esses vazamentos. Artigos da Dexi Digital.',
  },
  // Clínicas de procedimentos
  {
    slug: 'lead-de-clinica',
    title: 'O lead que some entre orçamento e agendamento',
    description: 'Por que o paciente pergunta o valor e desaparece, e o que fazer a respeito.',
    vertical: 'Clínicas de procedimentos',
    cluster: '1. Lead que some entre orçamento e agendamento',
    metaTitle: 'O lead que some entre orçamento e agendamento',
    metaDescription:
      'Por que o paciente pergunta o valor e desaparece, e o que a clínica pode fazer para levar essa conversa até o agendamento. Artigos da Dexi Digital.',
  },
  {
    slug: 'publicidade-medica',
    title: 'Publicidade médica e compliance no WhatsApp',
    description: 'O que a regulamentação permite falar no atendimento comercial de uma clínica.',
    vertical: 'Clínicas de procedimentos',
    cluster: '2. Publicidade e compliance',
    metaTitle: 'Publicidade médica e compliance no WhatsApp',
    metaDescription:
      'O que a regulamentação permite falar no atendimento comercial de uma clínica pelo WhatsApp e como a IA deve respeitar esses limites.',
  },
  {
    slug: 'recompra-clinica',
    title: 'Recompra e protocolo: receita recorrente em clínicas',
    description: 'Como transformar procedimentos recorrentes em receita previsível.',
    vertical: 'Clínicas de procedimentos',
    cluster: '3. Recompra e protocolo',
    metaTitle: 'Recompra e protocolo em clínicas',
    metaDescription:
      'Como transformar procedimentos recorrentes em receita previsível e onde a IA ajuda a clínica a lembrar o paciente na hora certa de voltar.',
  },
  {
    slug: 'precificacao-clinica',
    title: 'Ticket e pacotes: como precificar procedimentos',
    description: 'Como pacote e sessão avulsa mudam a conversa de venda em clínicas.',
    vertical: 'Clínicas de procedimentos',
    cluster: '4. Ticket e pacotes',
    metaTitle: 'Como precificar procedimentos em clínicas',
    metaDescription:
      'Como pacote e sessão avulsa mudam a conversa de venda em clínicas e o que isso significa para o ticket e para o retorno do paciente.',
  },
  {
    slug: 'ocupacao-de-agenda',
    title: 'Agenda como ativo: ocupação e cadeira ociosa',
    description: 'A matemática da ocupação de agenda em clínicas de procedimentos.',
    vertical: 'Clínicas de procedimentos',
    cluster: '5. Agenda como ativo',
    metaTitle: 'Ocupação de agenda e cadeira ociosa',
    metaDescription:
      'A matemática da ocupação de agenda em clínicas de procedimentos e onde a IA ajuda a reduzir a cadeira vazia. Artigos da Dexi Digital.',
  },
  {
    slug: 'ia-para-clinicas',
    title: 'IA no atendimento de clínicas sem ferir a LGPD',
    description: 'O que uma IA pode e não pode tocar quando o dado é de saúde.',
    vertical: 'Clínicas de procedimentos',
    cluster: '6. IA no atendimento sem ferir LGPD/dado sensível',
    metaTitle: 'IA no atendimento de clínicas e a LGPD',
    metaDescription:
      'O que uma IA pode e não pode tocar quando o dado é de saúde: LGPD, consentimento e regras para o atendimento comercial da clínica.',
  },
  // Construção e incorporação
  {
    slug: 'lead-de-lancamento',
    title: 'O lead de lançamento que esfria',
    description: 'Por que o lead de um lançamento imobiliário não morre, ele só espera.',
    vertical: 'Construção e incorporação',
    cluster: '1. Lead de lançamento que esfria',
    metaTitle: 'O lead de lançamento que esfria',
    metaDescription:
      'Por que o lead de um lançamento imobiliário não morre, só espera, e como manter o contato até a hora da proposta. Artigos da Dexi Digital.',
  },
  {
    slug: 'atribuicao-de-lead',
    title: 'Corretor, stand e imobiliária parceira: quem responde o lead',
    description: 'O problema de atribuição entre canais na venda de imóveis.',
    vertical: 'Construção e incorporação',
    cluster: '2. Corretor, stand e imobiliária parceira',
    metaTitle: 'Quem responde o lead: corretor ou parceira',
    metaDescription:
      'Corretor, stand ou imobiliária parceira: de quem é o lead? Veja como a atribuição entre canais afeta a venda de imóveis e onde a IA ajuda a incorporadora.',
    noindex: true,
  },
  {
    slug: 'ciclo-longo-imobiliario',
    title: 'Vender em ciclo longo sem sumir e sem incomodar',
    description: 'Como nutrir um lead imobiliário ao longo de um ciclo de venda de meses.',
    vertical: 'Construção e incorporação',
    cluster: '3. Ciclo longo e nutrição',
    metaTitle: 'Vender imóvel em ciclo longo sem sumir',
    metaDescription:
      'Como manter o contato com o lead imobiliário durante meses, sem incomodar, e onde a IA ajuda a chegar à proposta com o cliente pronto.',
    noindex: true,
  },
  {
    slug: 'carteira-incorporadora',
    title: 'Repasse, distrato e carteira: o cliente que já comprou',
    description: 'Gestão da carteira de quem financia com recursos próprios: cobrança, renegociação e o cliente que já comprou.',
    vertical: 'Construção e incorporação',
    cluster: '4. Repasse, distrato e carteira',
    metaTitle: 'Carteira da incorporadora e renegociação',
    metaDescription:
      'Repasse, distrato e carteira: como cobrar e renegociar com quem financia com recursos próprios e onde a IA ajuda a manter a carteira em dia.',
    noindex: true,
  },
  {
    slug: 'crm-imobiliario',
    title: 'CRM imobiliário e integração de dados',
    description: 'O que esperar da integração entre o CRM imobiliário e os outros sistemas da operação.',
    vertical: 'Construção e incorporação',
    cluster: '5. CRM imobiliário e integração',
    // Fora da tabela do handoff de dez/2026: meta escrita no mesmo padrão das demais.
    metaTitle: 'CRM imobiliário e integração de dados',
    metaDescription:
      'O que esperar da integração entre o CRM imobiliário e os outros sistemas da incorporadora, e onde a IA ajuda a vender sem trocar o que você já usa.',
  },
  {
    slug: 'indice-vgv',
    title: 'Previsibilidade de VGV na incorporação',
    description: 'Como a incorporadora ganha previsibilidade de VGV entre lançamento, venda e carteira.',
    vertical: 'Construção e incorporação',
    cluster: '6. Previsibilidade de VGV',
    metaTitle: 'Previsibilidade de VGV na incorporação',
    metaDescription:
      'Como a incorporadora ganha previsibilidade de VGV entre lançamento, venda e carteira, e onde a IA ajuda a medir cada etapa. Artigos da Dexi Digital.',
    noindex: true,
  },
];

export function getPillarBySlug(slug: string): Pillar | undefined {
  return PILLARS.find((p) => p.slug === slug);
}

const SEGMENTO_DA_VERTICAL: Record<string, SegmentoCta> = {
  Automotivo: 'automotivo',
  'Clínicas de procedimentos': 'clinicas',
  'Construção e incorporação': 'construtoras',
};

/** Segmento do CTA único da página do tema: sai da vertical do pilar. */
export function segmentoDoPilar(pilar: Pillar): SegmentoCta {
  return SEGMENTO_DA_VERTICAL[pilar.vertical] ?? 'geral';
}

/** Tema com menos de 3 artigos e marcado como página fina: fora do índice e do sitemap. */
export const ARTIGOS_PARA_INDEXAR_TEMA_FINO = 3;

export function temaForaDoIndice(pilar: Pillar, artigosPublicados: number): boolean {
  if (artigosPublicados === 0) return true; // só o "volte em breve"
  return pilar.noindex === true && artigosPublicados < ARTIGOS_PARA_INDEXAR_TEMA_FINO;
}
