import { buildMeta } from '@/lib/seo/meta';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getArticleBySlug, getAllArticles } from '@/lib/blog-data';
import { getDbPostBySlug } from '@/lib/blog-db';
import { semLegendaWordPress } from '@/lib/conteudo-legado';
import {
  hrefDoPost,
  comNomeCompleto,
  interpretarMarkdown,
  segmentoDoPost,
  semConviteAntigo,
  type Bloco,
  type Inline,
} from '@/lib/blog-conteudo';
import type { SegmentoCta } from '@/lib/cta';
import { getArticleSchema } from '@/lib/structured-data';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import CtaUnico from '@/components/ui/CtaUnico';

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

// Sem isso, o Next.js cacheia a página do post depois da primeira
// renderização e nunca mais reflete mudanças no banco (post editado,
// republicado ou removido continua servindo a versão antiga em cache).
export const dynamic = 'force-dynamic';

function findArticle(slug: string) {
  const legacy = getArticleBySlug(slug);
  if (legacy) {
    return {
      ...legacy,
      content: semLegendaWordPress(legacy.content),
      segmento: segmentoDoPost({ category: legacy.category }),
    };
  }
  const dbPost = getDbPostBySlug(slug);
  if (!dbPost || dbPost.status !== 'published') return undefined;
  return {
    slug: dbPost.slug,
    title: comNomeCompleto(dbPost.title),
    excerpt: comNomeCompleto(dbPost.excerpt),
    category: dbPost.category,
    readTime: dbPost.readTime,
    date: dbPost.publishedAt ?? new Date().toISOString(),
    dateModified: dbPost.updatedAt ?? undefined,
    author: dbPost.author,
    metaDescription: comNomeCompleto(dbPost.metaDescription),
    focusKeyword: dbPost.focusKeyword,
    content: dbPost.content,
    // Segmento do CTA do fim do post: pilar, vertical ou categoria (lib/blog-conteudo.ts).
    segmento: segmentoDoPost(dbPost),
  };
}

export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = findArticle(slug);

  if (!article) {
    return {
      title: 'Artigo não encontrado',
    };
  }

  // Título e descrição vêm do banco (posts da automação): o helper corta o
  // que passar de 60 e 155 caracteres; o H1 da página segue com o título inteiro.
  return buildMeta({
    title: article.title,
    description: article.metaDescription || article.excerpt,
    path: `/blog/${article.slug}`,
    type: 'article',
    publishedTime: article.date,
    modifiedTime: 'dateModified' in article ? article.dateModified : undefined,
    authors: [article.author],
  });
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = findArticle(slug);

  if (!article) {
    notFound();
  }

  // O convite antigo do fim do texto ("conversa de aderência") sai na
  // renderização: o bloco do CTA único, logo abaixo, é o chamado do post.
  const blocos = interpretarMarkdown(semConviteAntigo(article.content));

  // Article structured data
  const articleSchema = getArticleSchema(article);

  return (
    <main className="min-h-screen">
      {/* Article JSON-LD schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <BreadcrumbSchema
        trilha={[
          { nome: 'Blog', url: '/blog' },
          { nome: article.title, url: `/blog/${article.slug}` },
        ]}
      />

      {/* Hero Section */}
      <section className="section-hero-premium py-20 md:py-28 border-b border-[var(--border-subtle)]">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-4 animate-fade-in-up-subtle">
              <span className="px-3 py-1 text-xs font-semibold bg-[var(--color-primary-100)] dark:bg-[var(--color-primary-900)]/30 text-[var(--color-primary-900)] dark:text-[var(--color-primary-300)] rounded-full">{article.category}</span>
              <span className="text-xs text-[var(--text-tertiary)]">{article.readTime} de leitura</span>
            </div>
            <h1 className="titulo-post text-display-lg md:text-display-xl text-[var(--text-primary)] mb-4 animate-fade-in-up delay-75">{article.title}</h1>
            <div className="flex items-center gap-4 text-body-sm text-[var(--text-secondary)] animate-fade-in-up delay-100">
              <span>{article.author}</span>
              <span>•</span>
              <time dateTime={article.date}>
                {new Date(article.date).toLocaleDateString('pt-BR', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </time>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="section bg-[var(--bg-surface)]">
        <div className="container">
          <article className="max-w-3xl mx-auto">
            {blocos.map((bloco, i) => (
              <BlocoDoPost key={i} bloco={bloco} seg={article.segmento} />
            ))}
          </article>

          {/* CTA único do post, no fim do texto */}
          <aside
            className="max-w-3xl mx-auto mt-12 card p-8 md:p-10 text-center"
            aria-labelledby="cta-fim-post-titulo"
          >
            <h2 id="cta-fim-post-titulo" className="text-h3 mb-4 text-balance">
              Quer saber onde a IA vende na sua operação?
            </h2>
            <p className="text-body text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
              Em 30 minutos, a Lorrayne Paraiso, CTO da Dexi Digital, mostra onde a IA chega mais
              perto da venda, ou diz com clareza que ainda não é hora.
            </p>
            <CtaUnico local="blog-fim-post" seg={article.segmento} />
          </aside>

          {/* Back to Blog */}
          <div className="max-w-3xl mx-auto mt-12 pt-8 border-t border-[var(--border-subtle)]">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-link)] hover:text-[var(--text-link-hover)] transition-base">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Voltar para o Blog
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

// ---------------------------------------------------------------------------
// Corpo do post: blocos de lib/blog-conteudo.ts viram elementos. Todo texto
// (parágrafo, item, subtítulo e célula de tabela) passa por <TextoDoPost>, que
// é quem transforma negrito, link e código.
// ---------------------------------------------------------------------------

function TextoDoPost({ filhos, seg }: { filhos: Inline[]; seg: SegmentoCta }): ReactNode {
  return filhos.map((filho, i) => {
    switch (filho.tipo) {
      case 'negrito':
        return (
          <strong key={i} className="font-semibold text-[var(--text-primary)]">
            <TextoDoPost filhos={filho.filhos} seg={seg} />
          </strong>
        );
      case 'link':
        return (
          <Link
            key={i}
            href={hrefDoPost(filho.href, seg)}
            className="text-[var(--text-link)] hover:text-[var(--text-link-hover)] underline transition-base"
          >
            <TextoDoPost filhos={filho.filhos} seg={seg} />
          </Link>
        );
      case 'codigo':
        return (
          <code key={i} className="bg-[var(--bg-secondary)] px-1.5 py-0.5 rounded text-sm font-mono text-[var(--text-primary)]">
            {filho.texto}
          </code>
        );
      default:
        return filho.texto;
    }
  });
}

function BlocoDoPost({ bloco, seg }: { bloco: Bloco; seg: SegmentoCta }) {
  switch (bloco.tipo) {
    case 'titulo': {
      const texto = <TextoDoPost filhos={bloco.filhos} seg={seg} />;
      if (bloco.nivel === 2) return <h2 className="text-h3 mt-10 mb-4">{texto}</h2>;
      if (bloco.nivel === 3) return <h3 className="text-h4 mt-8 mb-3">{texto}</h3>;
      return <h4 className="text-h5 mt-6 mb-2">{texto}</h4>;
    }
    case 'lista':
      return (
        <ul className="list-disc list-inside space-y-2 mb-6 text-[var(--text-secondary)]">
          {bloco.itens.map((item, i) => (
            <li key={i}>
              <TextoDoPost filhos={item} seg={seg} />
            </li>
          ))}
        </ul>
      );
    case 'tarefa':
      return (
        <div className="flex items-start gap-3 mb-2">
          <input type="checkbox" checked={bloco.marcada} readOnly className="mt-1 accent-[var(--color-primary-600)]" />
          <span className="text-[var(--text-secondary)]">
            <TextoDoPost filhos={bloco.filhos} seg={seg} />
          </span>
        </div>
      );
    case 'tabela':
      return (
        <div className="overflow-x-auto mb-6">
          <table className="min-w-full border border-[var(--border-subtle)] rounded-xl overflow-hidden">
            <thead className="bg-[var(--bg-secondary)]">
              <tr>
                {bloco.cabecalho.map((celula, i) => (
                  <th key={i} className="px-4 py-3 text-left text-sm font-semibold text-[var(--text-primary)] border-b border-[var(--border-subtle)]">
                    <TextoDoPost filhos={celula} seg={seg} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bloco.linhas.map((linha, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-[var(--bg-primary)]' : 'bg-[var(--bg-secondary)]'}>
                  {linha.map((celula, j) => (
                    <td key={j} className="px-4 py-3 text-sm text-[var(--text-secondary)] border-b border-[var(--border-subtle)]">
                      <TextoDoPost filhos={celula} seg={seg} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'regua':
      return <hr className="my-8 border-[var(--border-subtle)]" />;
    default:
      return (
        <p className="text-body-sm text-[var(--text-secondary)] mb-4">
          <TextoDoPost filhos={bloco.filhos} seg={seg} />
        </p>
      );
  }
}
