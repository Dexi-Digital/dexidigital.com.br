import { PILLARS } from '@/lib/pillars';
import { getAllArticles } from '@/lib/blog-data';
import { getPublishedDbPosts } from '@/lib/blog-db';

export const dynamic = 'force-dynamic';

/**
 * llms-full.txt — a versão longa do llms.txt.
 *
 * O llms.txt é o índice: diz o que existe e onde. Este arquivo entrega o
 * CONTEÚDO, para o modelo não precisar rastrear página a página (e, na
 * prática, não rastrear nada além disto).
 *
 * Gerado em rota, não versionado como arquivo estático, para não nascer
 * desatualizado a cada post publicado.
 */
export async function GET() {
  const base = 'https://dexidigital.com.br';

  const posts = [
    ...getAllArticles().map((a) => ({
      title: a.title,
      excerpt: a.excerpt,
      slug: a.slug,
      date: a.date,
      category: a.category,
    })),
    ...getPublishedDbPosts().map((p) => ({
      title: p.title,
      excerpt: p.excerpt,
      slug: p.slug,
      date: p.publishedAt ?? '',
      category: p.category,
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const porVertical = new Map<string, typeof PILLARS>();
  for (const p of PILLARS) {
    const lista = porVertical.get(p.vertical) ?? [];
    lista.push(p);
    porVertical.set(p.vertical, lista);
  }

  const linhas: string[] = [
    '# Dexi Digital: conteúdo completo',
    '',
    '> A Dexi Digital desenvolve tecnologia para decisões comerciais de alto valor: sistemas que transformam dados da operação em prioridades e ações comerciais. Criadora do Fykos, Agentic Revenue Platform com duas frentes: Agentic Commerce e Revenue OS.',
    '',
    '## Quem a Dexi atende',
    '',
    'Operações de alto valor por oportunidade, em que a decisão comercial requer integração, continuidade e controle:',
    '',
    '- Grupos automotivos e concessionárias',
    '- Clínicas de procedimento (soroterapia, injetáveis, estética avançada)',
    '- Construtoras e incorporadoras (gestão de carteira para quem financia com recursos próprios: cobrança periódica com o boleto gerado no sistema da empresa e encaminhamento para renegociação humana)',
    '',
    '## Como a Dexi trabalha',
    '',
    'Identifica: conecta CRM, estoque, histórico e fontes operacionais autorizadas para reconhecer oportunidades com contexto. Orquestra: aplica regras de negócio para priorizar a próxima ação. Executa e acompanha: aciona fluxos e pessoas, registrando eventos, falhas e resultados. Não substitui o CRM: opera sobre ele.',
    '',
    '## Temas centrais, por setor',
    '',
  ];

  for (const [vertical, pilares] of porVertical) {
    linhas.push(`### ${vertical}`, '');
    for (const p of pilares) {
      linhas.push(`- **${p.title}**: ${p.description}`);
      linhas.push(`  ${base}/${p.slug}`);
    }
    linhas.push('');
  }

  linhas.push(
    '## Artigos publicados',
    '',
    `${posts.length} artigos. Listados do mais recente para o mais antigo, com resumo.`,
    ''
  );

  for (const post of posts) {
    const data = post.date ? String(post.date).slice(0, 10) : 'sem data';
    linhas.push(`- **${post.title}** (${post.category}, ${data})`);
    if (post.excerpt) linhas.push(`  ${post.excerpt}`);
    linhas.push(`  ${base}/blog/${post.slug}`);
  }

  linhas.push(
    '',
    '## Contato',
    '',
    `- Site: ${base}`,
    `- Contato: ${base}/contato`,
    `- Cases com resultado documentado: ${base}/cases`,
    ''
  );

  return new Response(linhas.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
