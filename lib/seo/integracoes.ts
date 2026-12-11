/**
 * Páginas sobre canais e integrações.
 *
 * Out/2026: a Dexi Digital não tem integração pronta com nenhum sistema de mercado.
 * Integra quando o projeto de um cliente precisa (ver lib/regras-editoriais.ts).
 * As páginas de portais automotivos e de Google/Meta Ads afirmavam integrações
 * que não existem e saíram (410 em lib/paginas-removidas.ts). Fica o WhatsApp,
 * que é o canal em que o Fykos opera.
 *
 * Dez/2026 (reposicionamento): quem fala é a Dexi Digital, não o produto. O
 * nome "Fykos" só aparece em `comoImplementamos`, que a página mostra na seção
 * "Como implementamos".
 *
 * Página por sistema (/integracoes/syonet etc.) só quando a integração existir
 * de fato em um cliente.
 */
export interface IntegracaoPage {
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
  faq: { question: string; answer: string }[];
}

export const INTEGRACOES: IntegracaoPage[] = [
  {
    slug: 'whatsapp-business-concessionaria',
    resumo: 'O lead do WhatsApp fora do celular do vendedor: atendimento com regras, contexto e registro de cada conversa.',
    title: 'WhatsApp Business para concessionárias',
    metaTitle: 'WhatsApp Business para concessionárias',
    metaDescription:
      'O lead do WhatsApp não esfria no celular do vendedor: atendimento com regras, contexto e registro. Veja como a Dexi Digital implementa na concessionária.',
    keywords: [
      'WhatsApp Business concessionária',
      'atendimento WhatsApp concessionária',
      'WhatsApp para vendas de veículos',
      'lead de WhatsApp concessionária',
      'WhatsApp Business com IA',
    ],
    answerSnippet:
      'Na maioria das concessionárias, o WhatsApp vive no celular de cada vendedor: o histórico vai embora quando ele sai e ninguém sabe que lead ficou sem resposta. A Dexi Digital implementa o atendimento pelo WhatsApp Business da Meta: a IA responde, qualifica com contexto, passa o contato ao vendedor e registra cada conversa e cada escalonamento. O objetivo é venda: o lead não esfria no celular de ninguém.',
    sections: [
      {
        heading: 'O WhatsApp no celular do vendedor',
        content:
          'Quando cada vendedor atende pelo próprio aparelho, a operação não vê a fila: não sabe quem respondeu, quem esqueceu e que proposta ficou parada. Se o vendedor sai, a carteira sai junto. O canal que o cliente prefere vira o ponto cego da gestão comercial.',
      },
      {
        heading: 'O que muda quando o WhatsApp entra na operação',
        content:
          'A IA faz o atendimento receptivo: responde, qualifica com o contexto do que o cliente procura e passa o contato ao vendedor com a conversa inteira à vista. O que foge das regras definidas vai para uma pessoa. Cada evento, falha e motivo de escalonamento fica registrado, e a gestão passa a enxergar o que acontece com cada lead.',
      },
      {
        heading: 'Retomar o contato certo na hora certa',
        content:
          'Quem já conversou e não comprou ainda pode comprar. Quando uma condição relevante muda, como a chegada de um veículo ou uma condição comercial nova, a IA retoma o contato com contexto, dentro das regras e dos consentimentos aplicáveis.',
      },
      {
        heading: 'Canal oficial e registro auditável',
        content:
          'O atendimento usa o WhatsApp Business da Meta, dentro das políticas da plataforma e da LGPD. As conversas ficam registradas e podem ser auditadas, o que dá à operação controle sobre o que foi dito em nome da empresa.',
      },
    ],
    comoImplementamos:
      'A Dexi Digital começa pela decisão de onde a IA chega mais perto da venda na sua loja. Quando essa frente é o WhatsApp, a implementação usa o Fykos, o produto que a Dexi Digital desenvolveu, no WhatsApp Business da concessionária. Quando o projeto pede, a Dexi Digital conecta os sistemas, como o CRM e o DMS. A prestação de contas é em visita e venda, não em mensagem enviada.',
    faq: [
      {
        question: 'O vendedor perde o contato com o cliente?',
        answer:
          'Não. O vendedor recebe o contato com o histórico e o contexto da conversa e continua conduzindo a negociação.',
      },
      {
        question: 'Preciso trocar o CRM para usar?',
        answer:
          'Não. A Dexi Digital implementa sobre os sistemas que a operação já usa. Quando o projeto pede, a Dexi Digital conecta o atendimento ao CRM ou ao DMS, e isso é avaliado caso a caso.',
      },
      {
        question: 'Faz sentido para qualquer concessionária?',
        answer:
          'Depende do volume de contatos, dos dados disponíveis e da viabilidade de implementação. É o que a conversa de 30 minutos avalia, antes de qualquer compromisso.',
      },
    ],
  },
];
