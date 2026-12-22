import { PILLARS } from '@/lib/pillars';
import { getAllArticles } from '@/lib/blog-data';
import { getPublishedDbPosts } from '@/lib/blog-db';
import { LIVROS, caminhoLivro, tituloCompleto } from '@/lib/livros';

export const dynamic = 'force-dynamic';

/**
 * llms-full.txt: a versão longa do llms.txt.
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
    '> IA só vale se terminar em venda. A gente descobre onde, e implementa. A Dexi Digital decide com você onde a IA chega mais perto da venda na sua operação e implementa com as ferramentas que você já usa.',
    '',
    '## O que a Dexi Digital faz',
    '',
    'A Dexi Digital é uma empresa de Uberlândia, em Minas Gerais, de consultoria e implementação de IA. Começa pela decisão de onde a IA chega mais perto da venda na operação, implementa com as ferramentas que a empresa já usa e presta contas em resultado, não em mensagem enviada. Quem conduz é a Lorrayne Paraiso, co-fundadora e CTO.',
    '',
    '## Quem a Dexi Digital atende',
    '',
    'A promessa vale para qualquer operação de venda. Há páginas próprias para três tipos de operação:',
    '',
    `- Concessionárias: do primeiro contato à visita na loja e à venda. ${base}/automotivo`,
    `- Construtoras e incorporadoras: do lançamento à carteira em dia. ${base}/construtoras`,
    `- Clínicas: da primeira conversa ao retorno do paciente. ${base}/clinicas`,
    '',
    'Atua em outro segmento? A mesma conversa de 30 minutos serve para decidir o seu caso.',
    '',
    '## Como a Dexi Digital trabalha',
    '',
    `A decisão vem antes da ferramenta: primeiro se decide onde a IA vale, depois se implementa sobre os sistemas que a empresa já usa, com supervisão humana e registro de cada etapa. O resultado é medido em venda, não em mensagem enviada. Etapas em ${base}/metodologia.`,
    '',
    'Depois de decidir onde a IA vale, a Dexi Digital implementa com o Fykos, com software sob medida ou organizando os dados da operação.',
    '',
    '## Fykos, produto da Dexi Digital',
    '',
    `O Fykos é um produto que a Dexi Digital desenvolveu e uma das ferramentas que ela implementa quando faz sentido. Ele observa os sistemas que a empresa já usa, identifica o que merece atenção, orienta a próxima ação e executa dentro de regras definidas, com supervisão humana. Cada etapa fica registrada. Não substitui o CRM: opera sobre ele. Página do produto: ${base}/o-fykos`,
    '',
    'Em construtoras e incorporadoras que financiam com recursos próprios, o fluxo em produção é a cobrança periódica dos compradores, com o código de barras tirado do sistema da própria empresa, e o encaminhamento para renegociação humana.',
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

  // Livros da co-fundadora: resposta direta, tese, capítulos e casos com fonte.
  linhas.push('## Livros', '');
  for (const livro of LIVROS) {
    linhas.push(`### ${tituloCompleto(livro)}`, '');
    linhas.push(`${base}${caminhoLivro(livro)}`, '');
    linhas.push(livro.resposta, '', `Tese: ${livro.tese}`, '', 'Capítulos:', '');
    for (const c of livro.capitulos) linhas.push(`${c.numero}. ${c.titulo}: ${c.resumo}`);
    linhas.push('', 'Casos citados no Capítulo 4 (números divulgados pelas empresas):', '');
    for (const c of livro.casos) linhas.push(`- ${c.empresa} (${c.setor}): ${c.oQueAIaFaz} ${c.resultado} Fonte: ${c.fonte.nome}, ${c.fonte.url}`);
    linhas.push('', 'Onde comprar:', '');
    for (const e of livro.edicoes) {
      linhas.push(`- ${e.nome}: ${e.url} (ASIN ${e.asin}${e.isbn ? `, ISBN ${e.isbn}` : ''}${e.paginas ? `, ${e.paginas} páginas` : ''})`);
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
    `- Conversa de 30 minutos com a Lorrayne Paraiso, CTO da Dexi Digital, para descobrir onde a IA vende na sua empresa: ${base}/contato`,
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
