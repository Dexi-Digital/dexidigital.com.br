// JSON-LD Structured Data for SEO and LLMO

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://dexidigital.com.br/#organization',
  name: 'Dexi Digital',
  url: 'https://dexidigital.com.br',
  logo: {
    '@type': 'ImageObject',
    url: 'https://dexidigital.com.br/logo.png',
    width: 512,
    height: 512,
  },
  image: 'https://dexidigital.com.br/og-image-home.jpg',
  description:
    'A Dexi Digital decide com você onde a IA chega mais perto da venda na sua operação e implementa com as ferramentas que você já usa.',
  // foundingDate saiu até a Lorrayne confirmar o ano (handoff de dez/2026).
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Uberlândia',
    addressRegion: 'MG',
    addressCountry: 'BR',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'contato@dexidigital.com.br',
    contactType: 'customer service',
    availableLanguage: ['Portuguese', 'English'],
  },
  areaServed: {
    '@type': 'Country',
    name: 'Brazil',
  },
  knowsAbout: [
    'IA para vendas',
    'Decisão de onde aplicar IA na operação comercial',
    'Implementação de IA sobre os sistemas existentes',
    'Fykos',
    'IA sobre CRM existente',
    'Tempo de resposta ao lead',
    'Inteligência de Dados',
    'Software Sob Medida para Empresas',
    'Grupos Automotivos',
    'Concessionárias',
    'Clínicas de procedimento',
    'Construtoras e Incorporadoras',
    'Integração com DMS e CRM',
    'Governança de IA',
  ],
  slogan: 'IA só vale se terminar em venda.',
  sameAs: [
    'https://www.instagram.com/dexi.digital/',
    'https://www.linkedin.com/company/dexi-digital',
    'https://github.com/Dexi-Digital',
  ],
};

// LocalBusiness schema for local SEO
export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': 'https://dexidigital.com.br/#localbusiness',
  name: 'Dexi Digital',
  description:
    'A Dexi Digital decide com você onde a IA chega mais perto da venda na sua operação, implementa com as ferramentas que você já usa e presta contas em resultado.',
  url: 'https://dexidigital.com.br',
  telephone: '+55-11-99184-7629',
  email: 'contato@dexidigital.com.br',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Uberlândia',
    addressRegion: 'MG',
    postalCode: '38400-000',
    addressCountry: 'BR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -18.9186,
    longitude: -48.2772,
  },
  areaServed: [
    {
      '@type': 'Country',
      name: 'Brazil',
    },
  ],
  priceRange: '$$$',
  openingHours: 'Mo-Fr 09:00-18:00',
  // `serviceType` não existe em ProfessionalService (só em Service): o
  // validator.schema.org acusava erro na home. Os serviços entram no catálogo.
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Serviços da Dexi Digital',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Conversa de 30 minutos',
          description:
            'Você conta como vende hoje e a Dexi Digital aponta onde a IA chega mais perto da venda, ou diz com clareza que ainda não é hora.',
        },
      },
      ...[
        'Decisão de onde a IA entra na operação',
        'Implementação de IA com as ferramentas que a empresa já usa',
        'Software sob medida com IA',
        'Dados organizados para decidir',
      ].map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    ],
  },
};

/**
 * O Fykos como produto da Dexi Digital. Fica só em /o-fykos, não no layout: o teste
 * de resultados avançados do Google pede preço ou avaliação em
 * SoftwareApplication e acusa erro sem eles, e o Fykos não tem preço público.
 * Assim a home, os posts, o comparativo e o glossário seguem sem erro.
 */
export function getFykosSchema(descricao: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': 'https://dexidigital.com.br/o-fykos#app',
    name: 'Fykos',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: descricao,
    url: 'https://dexidigital.com.br/o-fykos',
    sameAs: ['https://fykos.com.br'],
    publisher: { '@id': 'https://dexidigital.com.br/#organization' },
  };
}

/**
 * O Tekus como produto da Dexi Digital. Fica só em /o-tekus, pelo mesmo motivo do
 * getFykosSchema: sem preço público, SoftwareApplication no layout daria erro.
 */
export function getTekusSchema(descricao: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': 'https://dexidigital.com.br/o-tekus#app',
    name: 'Tekus',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: descricao,
    url: 'https://dexidigital.com.br/o-tekus',
    publisher: { '@id': 'https://dexidigital.com.br/#organization' },
  };
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://dexidigital.com.br/#website',
  url: 'https://dexidigital.com.br',
  name: 'Dexi Digital',
  description: 'IA só vale se terminar em venda.',
  publisher: {
    '@id': 'https://dexidigital.com.br/#organization',
  },
  inLanguage: 'pt-BR',
};

export const servicesSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://dexidigital.com.br/servicos/inteligencia-de-dados',
    name: 'Dados organizados para decidir',
    description:
      'Organizamos os dados da operação para que a decisão comercial saia de dado, não de achismo. É a base que dá contexto ao Fykos para priorizar e agir.',
    provider: {
      '@id': 'https://dexidigital.com.br/#organization',
    },
    serviceType: 'Data Intelligence',
    areaServed: {
      '@type': 'Country',
      name: 'Brazil',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços de Inteligência de Dados',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Painéis de acompanhamento para a gestão',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Modelagem e organização dos dados da operação',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Data warehouse na nuvem',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Governança de dados e LGPD',
          },
        },
      ],
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://dexidigital.com.br/servicos/software-sob-medida',
    name: 'Software sob medida com IA',
    description:
      'Nossa expertise de 10 anos em engenharia para criar soluções proprietárias que resolvem o que o mercado não resolve. Construímos a "última milha" da integração tecnológica, garantindo que a inovação se conecte perfeitamente aos sistemas legados e processos core da sua empresa.',
    provider: {
      '@id': 'https://dexidigital.com.br/#organization',
    },
    serviceType: 'Custom Software Development',
    areaServed: {
      '@type': 'Country',
      name: 'Brazil',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços de Desenvolvimento de Software',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Arquitetura moderna (microserviços, serverless)',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Testes automatizados e CI/CD',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Documentação técnica completa',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Suporte e evolução contínua',
          },
        },
      ],
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://dexidigital.com.br/o-fykos#servico',
    name: 'Fykos',
    description:
      'O Fykos é o produto que a Dexi Digital desenvolveu: identifica oportunidades nos sistemas que a empresa já usa e executa a próxima ação com regras definidas e supervisão humana.',
    provider: {
      '@id': 'https://dexidigital.com.br/#organization',
    },
    serviceType: 'Consultoria e implementação de IA',
    areaServed: {
      '@type': 'Country',
      name: 'Brazil',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços de IA Empresarial',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'IA governada e auditável',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Integração com sistemas existentes, quando o projeto pede',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Treinamento de equipes internas',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Roadmap de adoção gradual',
          },
        },
      ],
    },
  },
];

export function getHomePageSchemas() {
  // organizationSchema e websiteSchema NAO entram aqui: o layout raiz ja os
  // emite em toda pagina. Repetir gerava dois Organization com o mesmo @id
  // no HTML da home. O FAQPage da home sai do proprio app/page.tsx, a partir
  // das mesmas perguntas exibidas na pagina.
  return [...servicesSchema];
}

export function getArticleSchema(article: {
  slug: string;
  title: string;
  excerpt: string;
  metaDescription: string;
  date: string;
  /** Última correção do texto, quando houve. */
  dateModified?: string;
  author: string;
  category: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `https://dexidigital.com.br/blog/${article.slug}`,
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.date,
    dateModified: article.dateModified ?? article.date,
    // Sem autoria individual no blog, o autor é a própria organização, com o
    // mesmo nome do nó Organization. Com o nome do post ("Equipe Dexi
    // Digital"), o mesmo @id aparecia com dois nomes.
    author: {
      '@type': 'Organization',
      '@id': 'https://dexidigital.com.br/#organization',
      name: 'Dexi Digital',
      url: 'https://dexidigital.com.br',
    },
    publisher: {
      '@id': 'https://dexidigital.com.br/#organization',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://dexidigital.com.br/blog/${article.slug}`,
    },
    articleSection: article.category,
    inLanguage: 'pt-BR',
  };
}

/**
 * BreadcrumbList — o site tem hierarquia profunda (/setores/grupos/[slug],
 * /servicos/[x], /blog/[slug]) e nao declarava nenhuma. Sem isso o buscador
 * adivinha a posicao da pagina no conjunto, e o motor generativo cita a URL
 * sem saber de que secao ela veio.
 */
export function getBreadcrumbSchema(trilha: { nome: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trilha.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.nome,
      item: item.url.startsWith('http') ? item.url : `https://dexidigital.com.br${item.url}`,
    })),
  };
}

/**
 * HowTo — para metodologia e guias, que descrevem processo em etapas. E o
 * schema que alimenta resposta passo a passo em motor de busca e de resposta.
 */
export function getHowToSchema(input: {
  nome: string;
  descricao: string;
  url: string;
  etapas: { nome: string; texto: string }[];
  tempoTotal?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: input.nome,
    description: input.descricao,
    ...(input.tempoTotal ? { totalTime: input.tempoTotal } : {}),
    step: input.etapas.map((etapa, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: etapa.nome,
      text: etapa.texto,
      url: `${input.url}#etapa-${i + 1}`,
    })),
  };
}
