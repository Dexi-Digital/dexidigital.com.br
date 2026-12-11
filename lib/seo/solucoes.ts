/**
 * Páginas de solução (/solucoes/<slug>).
 *
 * Out/2026: as versões anteriores foram escritas por IA e afirmavam o que o
 * Fykos não faz ("< 30 segundos", integração com "todos os portais" e "qualquer
 * DMS", Instagram e Messenger, machine learning, predição de recompra, migração
 * de qualquer CRM). Saíram as páginas cuja premissa era um recurso inexistente
 * (integração DMS, atendimento omnichannel, CRM unificado); a que ficou usa só
 * o que lib/regras-editoriais.ts afirma sobre o produto.
 *
 * Dez/2026 (reposicionamento): quem fala é a Dexi Digital, não o produto. O
 * nome "Fykos" só aparece em `comoImplementamos`, que a página mostra na seção
 * "Como implementamos". O botão é o CTA único do site (components/ui/CtaUnico).
 */
export interface SolucaoPage {
  slug: string;
  /** Uma linha para o card nas páginas índice (/guias, /setores, /solucoes). */
  resumo: string;
  /** H1 da página e âncora dos cards. */
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  answerSnippet: string;
  sections: { heading: string; content: string }[];
  /** Texto da seção "Como implementamos": o único lugar em que o Fykos é citado. */
  comoImplementamos: string;
  resultados: string[];
  faq: { question: string; answer: string }[];
}

export const SOLUCOES: SolucaoPage[] = [
  {
    slug: 'gestao-leads-automotivo',
    resumo: 'Cada lead recebe resposta, qualificação com contexto e o vendedor certo, sobre o CRM que a loja já usa.',
    title: 'Gestão de leads para concessionárias',
    metaTitle: 'Gestão de leads para concessionárias',
    metaDescription:
      'Resposta, contexto e o vendedor certo para cada lead da concessionária, implementados sobre o CRM que você já usa. Veja como a Dexi Digital trabalha.',
    keywords: [
      'gestão de leads automotivo',
      'CRM concessionária leads',
      'leads concessionária IA',
      'qualificação leads automotivo',
      'follow-up automático concessionária',
    ],
    answerSnippet:
      'Lead de concessionária esfria rápido. A Dexi Digital implementa a gestão de leads com IA: quem chega recebe resposta, é qualificado com contexto e passa ao vendedor com o histórico da conversa. Quando uma condição relevante muda, como estoque ou condição comercial, os contatos que ficaram para trás são retomados. Tudo sobre os sistemas que a concessionária já usa.',
    sections: [
      {
        heading: 'Onde o lead se perde',
        content:
          'Concessionárias recebem leads de várias fontes: site, portais, redes sociais, campanhas pagas e quem chega à loja. Cada lead tem custo de mídia por trás. Quando a resposta demora, chega sem contexto ou depende de alguém lembrar do retorno, esse investimento vira oportunidade perdida, e ninguém enxerga o tamanho da perda.',
      },
      {
        heading: 'Resposta rápida, com contexto',
        content:
          'A IA atende o lead que chega pelo WhatsApp, entende o que ele procura e qualifica a conversa. Quem está pesquisando e quem está pronto para comprar recebem tratamentos diferentes, e o vendedor não começa do zero.',
      },
      {
        heading: 'Transição ao vendedor',
        content:
          'Quando o lead está pronto, a conversa passa ao vendedor com o contexto do que foi dito, e o responsável é avisado. Exceções vão para uma pessoa, dentro de regras definidas pela operação.',
      },
      {
        heading: 'Prioridade para o time',
        content:
          'O gestor não precisa adivinhar onde o time deve gastar energia. A IA ajuda a priorizar as oportunidades com mais chance de virar venda, a partir dos critérios comerciais da própria operação.',
      },
      {
        heading: 'Retomar o que ficou para trás',
        content:
          'Lead que esfriou não é lead perdido. Quando uma condição relevante muda, como um veículo que entrou no estoque ou uma condição comercial nova, a IA retoma o contato com contexto, em vez de mandar mensagem genérica.',
      },
    ],
    comoImplementamos:
      'A Dexi Digital começa pela decisão de onde a IA chega mais perto da venda na sua loja. Quando essa frente é a gestão de leads, a implementação usa o Fykos, o produto que a Dexi Digital desenvolveu, sobre o CRM e o WhatsApp que a concessionária já usa. Quando o projeto pede, a Dexi Digital conecta os sistemas. Cada etapa fica registrada, e a prestação de contas é em visita e venda, não em mensagem enviada.',
    resultados: [
      'Cada lead recebe resposta e acompanhamento',
      'Vendedor recebe a conversa com contexto, sem começar do zero',
      'Time comercial com prioridade clara sobre onde agir',
      'Cada etapa registrada: o que foi feito, o que falhou e por quê',
    ],
    faq: [
      {
        question: 'A IA substitui o CRM da concessionária?',
        answer:
          'Não. A Dexi Digital implementa sobre os sistemas que a concessionária já usa, sem exigir a troca do CRM.',
      },
      {
        question: 'Leads de portais e do site entram no fluxo?',
        answer:
          'Depende da operação. Quando o projeto pede, a Dexi Digital conecta as fontes de lead, o CRM e o DMS. O que conectar, e em que ordem, é decidido caso a caso, a partir da conversa de 30 minutos.',
      },
    ],
  },
];
