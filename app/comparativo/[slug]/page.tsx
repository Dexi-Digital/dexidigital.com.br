import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { COMPARATIVOS, findComparativo } from '@/lib/seo';
import { FAQSchema } from '@/components/seo/FAQSchema';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import LinkEvento from '@/components/ui/LinkEvento';
import CtaFinal from '@/components/secoes/CtaFinal';
import { ConteudosRelacionados } from '@/components/seo/ConteudosRelacionados';
import { buildMeta } from '@/lib/seo/meta';

interface PageProps {
  params: Promise<{ slug: string }>;
}

const LINK_TEXTO = 'inline-flex min-h-11 items-center text-sm font-semibold text-[var(--text-link)] hover:text-[var(--text-link-hover)] hover:underline';

// "2026-10-12" -> "12 de outubro de 2026", sem depender do fuso do servidor.
function formatarData(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export async function generateStaticParams() {
  return COMPARATIVOS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = findComparativo(slug);
  if (!data) return {};

  return buildMeta({
    title: data.metaTitle,
    description: data.metaDescription,
    path: `/comparativo/${slug}`,
    type: 'article',
    keywords: data.keywords,
  });
}

export default async function ComparativoPage({ params }: PageProps) {
  const { slug } = await params;
  const data = findComparativo(slug);
  if (!data) notFound();

  return (
    <main className="min-h-screen">
      <FAQSchema faqs={data.faq} pageName={data.title} />
      <BreadcrumbSchema
        trilha={[
          { nome: 'Soluções', url: '/solucoes' },
          { nome: data.title, url: `/comparativo/${data.slug}` },
        ]} />

      {/* Hero */}
      <section className="section-hero-premium py-24 md:py-32 border-b border-[var(--border-subtle)]">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <nav className="text-sm text-[var(--text-tertiary)] mb-6">
              <Link href="/" className="hover:text-[var(--color-primary-500)]">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/solucoes" className="hover:text-[var(--color-primary-500)]">Soluções</Link>
              <span className="mx-2">/</span>
              <span className="text-[var(--text-secondary)]">{data.title}</span>
            </nav>
            <p className="text-overline mb-4 animate-fade-in-up-subtle">COMPARATIVO</p>
            <h1 className="text-display-xl md:text-display-2xl text-[var(--text-primary)] mb-6 animate-fade-in-up delay-75">
              {data.title}
            </h1>
            <p className="text-lead text-[var(--text-secondary)] max-w-3xl mb-6 animate-fade-in-up delay-100">
              {data.answerSnippet}
            </p>
            <p className="text-body-sm text-[var(--text-tertiary)]">
              Revisado em <time dateTime={data.revisadoEm}>{formatarData(data.revisadoEm)}</time>
            </p>
          </div>
        </div>
      </section>

      {/* Tabela Comparativa */}
      <section className="section-lg bg-[var(--bg-surface)]">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-h2 mb-8 text-center">Comparativo lado a lado</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b-2 border-[var(--border-subtle)]">
                    <th className="text-left py-4 px-4 text-body-sm font-semibold text-[var(--text-tertiary)] uppercase tracking-wider">Critério</th>
                    <th className="text-left py-4 px-4 text-body-sm font-semibold text-[var(--text-link)] uppercase tracking-wider">{data.colunas.dexi}</th>
                    <th className="text-left py-4 px-4 text-body-sm font-semibold text-[var(--text-tertiary)] uppercase tracking-wider">{data.colunas.outro}</th>
                  </tr>
                </thead>
                <tbody>
                  {data.tabelaComparativa.map((row) => (
                    <tr key={row.criterio} className="border-b border-[var(--border-subtle)]">
                      <td className="py-4 px-4 text-body-sm font-medium text-[var(--text-primary)]">{row.criterio}</td>
                      <td className="py-4 px-4 text-body-sm text-[var(--text-secondary)]">{row.dexi}</td>
                      <td className="py-4 px-4 text-body-sm text-[var(--text-tertiary)]">{row.concorrente}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="section-lg">
        <div className="container">
          <div className="max-w-3xl mx-auto space-y-12">
            {data.sections.map((s, i) => (
              <div key={i}>
                <h2 className="text-h3 text-[var(--text-primary)] mb-4">{s.heading}</h2>
                <p className="text-[var(--text-secondary)] leading-relaxed">{s.content}</p>
              </div>
            ))}
            {/* O único lugar da página em que o Fykos é citado. */}
            <div id="como-implementamos">
              <h2 className="text-h3 text-[var(--text-primary)] mb-4">Como implementamos</h2>
              <p className="text-[var(--text-secondary)] leading-relaxed">{data.comoImplementamos}</p>
              <p className="mt-4">
                <LinkEvento href="/o-fykos" evento={{ tipo: 'fykos_click' }} className={LINK_TEXTO}>
                  Conhecer o Fykos →
                </LinkEvento>
              </p>
            </div>
            {data.fontes.length > 0 && (
              <div>
                <h2 className="text-h3 text-[var(--text-primary)] mb-4">Fontes</h2>
                <ul className="space-y-2 text-body-sm text-[var(--text-secondary)]">
                  {data.fontes.map((f) => (
                    <li key={f.url}>
                      <a href={f.url} rel="noopener" className="underline hover:text-[var(--color-primary-500)]">
                        {f.titulo}
                      </a>
                      , consultado em {formatarData(f.consultadoEm)}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-lg bg-[var(--bg-surface)] border-t border-[var(--border-subtle)]">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-h2 mb-8">Perguntas frequentes</h2>
            <div className="space-y-4">
              {data.faq.map((f) => (
                <details key={f.question} className="card p-6 group">
                  <summary className="cursor-pointer text-h5 text-[var(--text-primary)] list-none flex items-center justify-between">
                    {f.question}
                    <svg className="w-5 h-5 text-[var(--color-primary-500)] transition-transform group-open:rotate-180 flex-shrink-0 ml-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <p className="mt-4 text-body-sm text-[var(--text-secondary)]">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ConteudosRelacionados caminho={`/comparativo/${data.slug}`} />

      <CtaFinal
        titulo="Descubra onde a IA vende na sua loja."
        texto="Você conta como a loja vende hoje. Nós apontamos onde a IA pode chegar mais perto da venda e dizemos com clareza se não fizer sentido."
        seg="automotivo"
      />
    </main>
  );
}
