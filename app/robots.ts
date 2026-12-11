import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://dexidigital.com.br';

  // Um grupo só, para todos os robôs. Até dez/2026 havia mais 8 grupos, um por
  // robô de LLM (GPTBot, ClaudeBot, PerplexityBot e outros), idênticos a este:
  // não liberavam nada que o "*" já não liberasse e o Lighthouse chegou a
  // acusar "robots.txt is not valid". Os robôs de LLM continuam liberados pelo
  // "*"; se um dia o "*" ficar mais restrito, aí sim eles voltam com grupo próprio.
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
