/**
 * Livros da Lorrayne Paraiso (co-fundadora e CTO da Dexi). Fonte única para a
 * página do livro, o JSON-LD, o e-mail da amostra e o llms-full.txt.
 *
 * Por que um arquivo de dados: a ideia é virar série. O próximo livro entra
 * como mais um item de LIVROS, e a página /livros (índice) passa a fazer
 * sentido quando houver dois.
 *
 * Regras do conteúdo:
 * - só fatos que estão no livro ou na ficha da Amazon. Número de caso sempre
 *   com a fonte original (as mesmas referências do livro);
 * - sem travessão (regra da Dexi; o teste confere);
 * - sem preço: muda na Amazon e a página ficaria desatualizada.
 *
 * Sem imports com alias: roda no Next e no `node --test`.
 */

export interface Capitulo {
  numero: number;
  titulo: string;
  /** Uma frase sobre o que o capítulo discute. */
  resumo: string;
}

export interface CasoLivro {
  empresa: string;
  setor: string;
  oQueAIaFaz: string;
  resultado: string;
  fonte: { nome: string; url: string };
}

export interface Pergunta {
  question: string;
  answer: string;
}

export interface Livro {
  slug: string;
  titulo: string;
  subtitulo: string;
  autora: {
    nome: string;
    cargo: string;
    bio: string;
    foto: string;
    linkedin: string;
  };
  /** Data da primeira publicação (ISO). */
  publicadoEm: string;
  idioma: 'pt-BR';
  /** Resposta direta para "o que é este livro": abre a página e o llms. */
  resposta: string;
  tese: string;
  paraQuem: string[];
  capa: { url: string; width: number; height: number; alt: string };
  imagemOg: { url: string; width: number; height: number; alt: string };
  edicoes: {
    formato: 'EBook' | 'Paperback';
    nome: string;
    url: string;
    loja: string;
    asin: string;
    isbn?: string;
    paginas?: number;
    observacao?: string;
  }[];
  capitulos: Capitulo[];
  amostra: {
    capitulo: number;
    /** Arquivo fora de /public: só sai anexado ao e-mail. */
    arquivo: string;
    nomeAnexo: string;
    paginas: number;
  };
  casos: CasoLivro[];
  temas: string[];
  faq: Pergunta[];
}

export const BIG_BANG_DA_IA: Livro = {
  slug: 'o-big-bang-da-ia',
  titulo: 'O Big Bang da IA',
  subtitulo: 'Como a Inteligência se Tornou a Nova Infraestrutura Básica da Civilização',
  autora: {
    nome: 'Lorrayne Paraiso',
    cargo: 'Co-fundadora e CTO da Dexi Digital',
    bio:
      'Engenheira de software com mais de uma década em sistemas críticos. É co-fundadora e CTO da Dexi Digital, onde é a arquiteta principal do Fykos, produto de inteligência e execução comercial que opera em grupos automotivos e outras operações de alto valor no Brasil.',
    foto: '/images/team/lorrayne-perfil-marketing.jpg',
    linkedin: 'https://linkedin.com/in/lorrayneparaiso',
  },
  publicadoEm: '2026-03-30',
  idioma: 'pt-BR',
  resposta:
    'O Big Bang da IA é um livro de Lorrayne Paraiso, co-fundadora e CTO da Dexi Digital, publicado em março de 2026. Ele trata a inteligência artificial como mudança de infraestrutura, e não como mágica: mostra por que a IA está baixando o custo de interpretar contexto e apoiar decisões, onde ela já gera valor em empresas brasileiras, quais são os riscos e como a governança e a liderança precisam mudar.',
  tese:
    'O computador barateou o processamento da informação. A internet barateou a distribuição. A inteligência artificial começa a baratear algo que sempre foi caro: interpretar contexto e apoiar decisões. Quando o custo da decisão cai, a forma de operar, de competir e de trabalhar muda.',
  paraQuem: [
    'Gestores, diretores e donos de empresa que precisam decidir onde a IA entra na operação.',
    'Líderes de tecnologia que querem separar o que é mudança estrutural do que é só marketing.',
    'Quem já testou IA na empresa e viu o piloto não virar operação.',
  ],
  capa: {
    url: '/images/livros/o-big-bang-da-ia-capa.jpg',
    width: 800,
    height: 1280,
    alt: 'Capa do livro O Big Bang da IA, de Lorrayne Paraiso',
  },
  imagemOg: {
    url: '/images/livros/o-big-bang-da-ia-og.jpg',
    width: 1200,
    height: 630,
    alt: 'O Big Bang da IA, livro de Lorrayne Paraiso, co-fundadora e CTO da Dexi Digital',
  },
  edicoes: [
    {
      formato: 'EBook',
      nome: 'eBook Kindle',
      url: 'https://www.amazon.com.br/dp/B0GRX7K2B8',
      loja: 'Amazon.com.br',
      asin: 'B0GRX7K2B8',
      observacao: 'Disponível no Kindle Unlimited.',
    },
    {
      formato: 'Paperback',
      nome: 'Livro impresso',
      url: 'https://www.amazon.com/dp/B0GS4TCJ64',
      loja: 'Amazon.com',
      asin: 'B0GS4TCJ64',
      isbn: '9798251520651',
      paginas: 88,
      observacao: 'Impressão sob demanda pela Amazon dos Estados Unidos.',
    },
  ],
  capitulos: [
    { numero: 1, titulo: 'A Acumulação Silenciosa', resumo: 'Eletricidade, computador e internet como uma sequência: a IA é a etapa seguinte, não um salto que surgiu do nada.' },
    { numero: 2, titulo: 'O Colapso do Custo da Decisão', resumo: 'A IA barateia uma capacidade que sempre foi cara: interpretar contexto e transformar informação em resposta.' },
    { numero: 3, titulo: 'Quando Tecnologias Viram Infraestrutura', resumo: 'O ponto decisivo de uma tecnologia é quando deixa de ser espetáculo e passa a funcionar de forma contínua e previsível.' },
    { numero: 4, titulo: 'Onde a IA Já Gera Valor no Brasil', resumo: 'Os casos de Itaú, TIM e SulAmérica e o de uma concessionária, com o padrão que se repete entre eles.' },
    { numero: 5, titulo: 'O Custo do Excesso de Entusiasmo', resumo: 'Alucinação, viés e o piloto que nunca vira operação: onde a IA falha e por que isso importa tanto quanto onde funciona.' },
    { numero: 6, titulo: 'Governança da Inteligência Artificial', resumo: 'Explicar, auditar e responsabilizar como condição para usar IA na operação, e não como burocracia posterior.' },
    { numero: 7, titulo: 'A Reorganização das Empresas', resumo: 'Empresas acumularam sistemas e relatórios sobre o passado, mas não ganharam na mesma medida a capacidade de agir.' },
    { numero: 8, titulo: 'A Nova Economia da Decisão', resumo: 'A decisão deixa de ser um recurso restrito ao topo, e as estruturas montadas em torno dessa escassez perdem sentido.' },
    { numero: 9, titulo: 'Organizações Cognitivas', resumo: 'As empresas foram desenhadas para compensar o custo de interpretar informação. O que muda quando esse custo cai.' },
    { numero: 10, titulo: 'Velocidade Competitiva', resumo: 'Ganhar depende cada vez menos de saber o que aconteceu e cada vez mais de agir antes que a informação perca valor.' },
    { numero: 11, titulo: 'O Novo Papel da Liderança', resumo: 'O líder deixa de ser o filtro obrigatório de toda decisão e passa a construir o critério que permite distribuí-la.' },
    { numero: 12, titulo: 'A Civilização Assistida', resumo: 'O que muda além da empresa quando interpretar contexto e apoiar decisões passa a custar menos.' },
  ],
  amostra: {
    capitulo: 4,
    arquivo: 'conteudo/livros/o-big-bang-da-ia-amostra.pdf',
    nomeAnexo: 'O-Big-Bang-da-IA-amostra-capitulo-4.pdf',
    paginas: 14,
  },
  casos: [
    {
      empresa: 'Itaú Unibanco',
      setor: 'Banco',
      oQueAIaFaz: 'Inteligência Itaú (nov/2024) e agente de investimentos com IA generativa, 24 horas por dia (jun/2025).',
      resultado: 'Itaú EMPs lançado em seis meses, com NPS acima de 70, segundo o banco no Itaú Day 2025.',
      fonte: {
        nome: 'Itaú Unibanco, transcrição do Itaú Day 2025',
        url: 'https://www.itau.com.br/download-file/v2/d/42787847-4cf6-4461-94a5-40ed237dca33/94f3b52e-852c-d39c-406b-946f07f216de?origin=2',
      },
    },
    {
      empresa: 'TIM Brasil',
      setor: 'Telecomunicações',
      oQueAIaFaz: 'O TIM AI System (TAIS) conduz interações do call center de ponta a ponta, e um copiloto apoia os atendentes.',
      resultado: 'O TAIS aumentou em 16% a satisfação do cliente, com mais de 90% de precisão; o copiloto reduz o tempo de atendimento em até 30%.',
      fonte: {
        nome: 'TIM Brasil, comunicado com a Oracle (dez/2025)',
        url: 'https://www.tim.com.br/sobre-a-tim/sala-de-imprensa/press-releases/institucional/tim-brasil-amplia-colaboracao-com-oracle-para-acelerar-inovacoes-com-ia',
      },
    },
    {
      empresa: 'SulAmérica',
      setor: 'Saúde e seguros',
      oQueAIaFaz: 'Leitura de mais de 500 mil documentos de 30 mil processos para a defesa jurídica, com a plataforma da Enter.',
      resultado: 'Padrões de litigância predatória identificados e esboços de peças para o jurídico revisar.',
      fonte: {
        nome: 'Enter, caso SulAmérica',
        url: 'https://www.getenter.ai/customer-stories/sulamerica',
      },
    },
  ],
  temas: [
    'Inteligência artificial nas empresas',
    'IA como infraestrutura',
    'Custo da decisão',
    'Governança de IA',
    'Casos de IA no Brasil',
    'Liderança na era da IA',
    'Transformação digital',
  ],
  faq: [
    {
      question: 'Sobre o que é o livro O Big Bang da IA?',
      answer:
        'É um livro sobre inteligência artificial como mudança de infraestrutura nas empresas. A tese é que a IA está baixando o custo de interpretar contexto e apoiar decisões, assim como o computador baixou o custo de processar informação e a internet o de distribuí-la. O livro discute casos brasileiros, riscos como alucinação e viés, governança, a reorganização das empresas e o papel da liderança.',
    },
    {
      question: 'Quem escreveu O Big Bang da IA?',
      answer:
        'Lorrayne Paraiso, engenheira de software, co-fundadora e CTO da Dexi Digital, empresa de Uberlândia (MG) que desenvolve o Fykos, produto de inteligência e execução comercial.',
    },
    {
      question: 'Onde comprar O Big Bang da IA?',
      answer:
        'Na Amazon. O eBook Kindle está na Amazon.com.br e faz parte do Kindle Unlimited. O livro impresso, com 88 páginas e ISBN 9798251520651, é vendido pela Amazon.com.',
    },
    {
      question: 'Dá para ler um capítulo de graça?',
      answer:
        'Sim. Nesta página você recebe por e-mail um PDF com o Prefácio e o Capítulo 4, "Onde a IA Já Gera Valor no Brasil", que traz os casos de Itaú, TIM e SulAmérica com as fontes.',
    },
    {
      question: 'Quantos capítulos e páginas tem o livro?',
      answer:
        'São 12 capítulos, além de Prefácio, Agradecimentos, Mensagem Final e Referências. A edição impressa tem 88 páginas no formato 6 x 9 polegadas.',
    },
    {
      question: 'O livro é técnico?',
      answer:
        'Não. É escrito para gestores, líderes e donos de empresa, sem código e sem jargão técnico. O foco é o que muda na operação, na decisão e na organização das empresas.',
    },
    {
      question: 'Qual a relação do livro com a Dexi Digital?',
      answer:
        'A autora é co-fundadora e CTO da Dexi Digital. O livro não é sobre os produtos da empresa, mas parte da experiência de acompanhar operações reais em empresas brasileiras, e o Capítulo 4 inclui um caso de atendimento comercial com IA numa concessionária atendida pela Dexi.',
    },
  ],
};

export const LIVROS: Livro[] = [BIG_BANG_DA_IA];

export function caminhoLivro(livro: Livro): string {
  return `/livros/${livro.slug}`;
}

export function tituloCompleto(livro: Livro): string {
  return `${livro.titulo}: ${livro.subtitulo}`;
}

const SITE = 'https://dexidigital.com.br';
const abs = (caminho: string) => (caminho.startsWith('http') ? caminho : `${SITE}${caminho}`);

/**
 * JSON-LD da página do livro, num @graph só: WebPage (ItemPage) que tem como
 * assunto principal o Book, as duas edições (workExample), os capítulos
 * (hasPart) e a autora como Person ligada à Organization da Dexi.
 *
 * Sem `offers`: o preço muda na Amazon. Sem `aggregateRating`: o livro ainda
 * não tem avaliações, e inventar seria motivo de ação manual do Google.
 */
export function schemaLivro(livro: Livro) {
  const url = abs(caminhoLivro(livro));
  const idLivro = `${url}#livro`;
  const idAutora = `${url}#autora`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ItemPage',
        '@id': `${url}#pagina`,
        url,
        name: `${livro.titulo}, livro de ${livro.autora.nome}`,
        description: livro.resposta,
        inLanguage: livro.idioma,
        isPartOf: { '@id': `${SITE}/#website` },
        mainEntity: { '@id': idLivro },
        about: { '@id': idLivro },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: abs(livro.capa.url),
          width: livro.capa.width,
          height: livro.capa.height,
        },
      },
      {
        '@type': 'Book',
        '@id': idLivro,
        name: livro.titulo,
        alternateName: tituloCompleto(livro),
        headline: tituloCompleto(livro),
        author: { '@id': idAutora },
        url,
        image: abs(livro.capa.url),
        description: livro.resposta,
        abstract: livro.tese,
        inLanguage: livro.idioma,
        datePublished: livro.publicadoEm,
        genre: ['Negócios', 'Tecnologia', 'Gestão'],
        about: livro.temas.map((name) => ({ '@type': 'Thing', name })),
        keywords: livro.temas.join(', '),
        audience: { '@type': 'BusinessAudience', audienceType: 'Gestores, líderes e donos de empresa' },
        numberOfPages: livro.edicoes.find((e) => e.paginas)?.paginas,
        workExample: livro.edicoes.map((e) => ({
          '@type': 'Book',
          '@id': `${url}#edicao-${e.formato.toLowerCase()}`,
          name: livro.titulo,
          bookFormat: `https://schema.org/${e.formato}`,
          inLanguage: livro.idioma,
          datePublished: livro.publicadoEm,
          url: e.url,
          sameAs: e.url,
          author: { '@id': idAutora },
          identifier: { '@type': 'PropertyValue', propertyID: 'ASIN', value: e.asin },
          ...(e.isbn ? { isbn: e.isbn } : {}),
          ...(e.paginas ? { numberOfPages: e.paginas } : {}),
        })),
        hasPart: livro.capitulos.map((c) => ({
          '@type': 'Chapter',
          position: c.numero,
          name: c.titulo,
          description: c.resumo,
        })),
        citation: livro.casos.map((c) => ({ '@type': 'CreativeWork', name: c.fonte.nome, url: c.fonte.url })),
      },
      {
        '@type': 'Person',
        '@id': idAutora,
        name: livro.autora.nome,
        jobTitle: 'Co-fundadora e CTO',
        description: livro.autora.bio,
        image: abs(livro.autora.foto),
        worksFor: { '@id': `${SITE}/#organization` },
        sameAs: [livro.autora.linkedin],
        knowsAbout: ['Inteligência artificial', 'Arquitetura de software', 'Governança de IA', 'Inteligência comercial'],
      },
    ],
  };
}
