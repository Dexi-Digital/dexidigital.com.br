import { buildMeta } from '@/lib/seo/meta';
import Link from 'next/link';
import { getAllArticles } from '@/lib/blog-data';
import { getPublishedDbPosts } from '@/lib/blog-db';
import { BlogGrid, type BlogCard } from '@/components/blog/BlogGrid';
import NewsletterForm from '@/components/blog/NewsletterForm';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { PILLARS } from '@/lib/pillars';
import { comNomeCompleto } from '@/lib/blog-conteudo';

export const metadata = buildMeta({
  title: 'Blog: onde a venda se perde e como fechar',
  description:
    'Para quem vende alto ticket com ciclo longo: concessionárias, clínicas e incorporadoras. O que acontece entre o contato entrar e a venda fechar.',
  path: '/blog',
});

export const dynamic = 'force-dynamic';

export default function BlogPage() {
  const legacyArticles = getAllArticles();
  const publicados = getPublishedDbPosts();
  // Temas (pilares) com post publicado: os mesmos que estão no sitemap. Sem esta
  // lista, pilar com um post só recebia um único link interno.
  const temas = PILLARS.filter((pilar) => publicados.some((p) => p.pillarLink === `/${pilar.slug}`));
  const verticais = [...new Set(temas.map((t) => t.vertical))];
  const dbPosts = publicados.map((p) => ({
    slug: p.slug,
    title: comNomeCompleto(p.title),
    excerpt: comNomeCompleto(p.excerpt),
    category: p.category,
    readTime: p.readTime,
    date: p.publishedAt ?? new Date().toISOString(),
    author: p.author,
    metaDescription: p.metaDescription,
    focusKeyword: p.focusKeyword,
    content: p.content,
  }));
  // Enxuga para os campos do card antes de cruzar para o client component: o
  // `content` dos 600 posts nao pode ir no payload da pagina.
  const articles: BlogCard[] = [...legacyArticles, ...dbPosts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .map(({ slug, title, excerpt, category, readTime, date }) => ({
      slug,
      title,
      excerpt,
      category,
      readTime,
      date,
    }));

  return (
    <main className="min-h-screen">
      <BreadcrumbSchema trilha={[{ nome: 'Blog', url: '/blog' }]} />
      {/* Hero Section */}
      <section className="section-hero-premium py-24 md:py-32 border-b border-[var(--border-subtle)]">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-overline mb-4 animate-fade-in-up-subtle">Blog</p>
            <h1 className="text-display-xl md:text-display-2xl text-[var(--text-primary)] mb-6 animate-fade-in-up delay-75">
              <span className="text-display-gradient">Onde a venda se perde, e como fechar</span>
            </h1>
            <p className="text-lead max-w-2xl mx-auto animate-fade-in-up delay-100">
              Escrevemos para quem vende alto ticket com ciclo longo: grupos automotivos, clínicas de procedimento e incorporadoras. Sem teoria de transformação digital: o que acontece entre o lead entrar e o negócio fechar.
            </p>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="section bg-[var(--bg-surface)]">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <BlogGrid articles={articles} />
          </div>
        </div>
      </section>

      {/* Temas: links para os pilares que já têm post */}
      {temas.length > 0 && (
        <section className="section border-t border-[var(--border-subtle)]" aria-labelledby="temas-do-blog">
          <div className="container">
            <div className="max-w-6xl mx-auto">
              <h2 id="temas-do-blog" className="text-h3 mb-8">
                Temas do blog
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                {verticais.map((vertical) => (
                  <div key={vertical}>
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-[var(--text-tertiary)] mb-3">
                      {vertical}
                    </h3>
                    <ul className="space-y-2">
                      {temas
                        .filter((t) => t.vertical === vertical)
                        .map((t) => (
                          <li key={t.slug}>
                            <Link
                              href={`/${t.slug}`}
                              className="text-body-sm text-[var(--text-secondary)] hover:text-[var(--color-primary-600)] hover:underline"
                            >
                              {t.title}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Newsletter CTA */}
      <section className="section-lg section-gradient">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-h2 mb-4">Inteligência comercial na sua caixa de entrada</h2>
            <p className="text-lead mb-8">
              Análises sobre receita, previsibilidade de venda e execução comercial em operações em que cada oportunidade vale muito.
            </p>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </main>
  );
}

