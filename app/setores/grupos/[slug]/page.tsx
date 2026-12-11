import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { GRUPOS, findGrupo } from '@/lib/seo';
import { FAQSchema } from '@/components/seo/FAQSchema';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import CtaUnico, { MicrotextoCta } from '@/components/ui/CtaUnico';
import LinkEvento from '@/components/ui/LinkEvento';
import CtaFinal from '@/components/secoes/CtaFinal';
import { ConteudosRelacionados } from '@/components/seo/ConteudosRelacionados';
import { buildMeta } from '@/lib/seo/meta';

interface PageProps {
  params: Promise<{ slug: string }>;
}

const LINK_TEXTO = 'inline-flex min-h-11 items-center text-sm font-semibold text-[var(--text-link)] hover:text-[var(--text-link-hover)] hover:underline';

export async function generateStaticParams() {
  return GRUPOS.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = findGrupo(slug);
  if (!data) return {};

  return buildMeta({
    title: data.metaTitle,
    description: data.metaDescription,
    path: `/setores/grupos/${slug}`,
    type: 'article',
    keywords: data.keywords,
  });
}

// Perfil de grupo: o CTA sai com o rótulo "no meu grupo".
export default async function GrupoPage({ params }: PageProps) {
  const { slug } = await params;
  const data = findGrupo(slug);
  if (!data) notFound();

  return (
    <main className="min-h-screen">
      <FAQSchema faqs={data.faq} pageName={`IA para ${data.nome}`} />
      <BreadcrumbSchema
        trilha={[
          { nome: 'Setores', url: '/setores' },
          { nome: data.nome, url: `/setores/grupos/${data.slug}` },
        ]}
      />

      {/* Hero */}
      <section className="section-hero-premium py-24 md:py-32 border-b border-[var(--border-subtle)]">
        <div className="container">
          {/* No celular o botão vem logo depois do título e o parágrafo de
              resposta desce para baixo dele (handoff mobile, 4.3 e 5.9). No
              desktop a ordem é a de sempre. */}
          <div className="max-w-4xl mx-auto flex flex-col sm:block">
            <p className="mb-2 sm:mb-6">
              <Link href="/automotivo" className={LINK_TEXTO}>
                ← Ver todas as páginas para concessionárias
              </Link>
            </p>
            <nav className="text-sm text-[var(--text-tertiary)] mb-3 sm:mb-6">
              <Link href="/" className="inline-flex min-h-11 items-center hover:text-[var(--color-primary-500)]">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/setores" className="inline-flex min-h-11 items-center hover:text-[var(--color-primary-500)]">Setores</Link>
              <span className="mx-2">/</span>
              <span className="text-[var(--text-secondary)]">{data.nome}</span>
            </nav>
            <p className="text-overline mb-4 animate-fade-in-up-subtle">IA PARA {data.nome.toUpperCase()}</p>
            <h1 className="text-display-xl md:text-display-2xl text-[var(--text-primary)] mb-6 animate-fade-in-up delay-75">
              {data.h1}
            </h1>
            <p className="order-1 sm:order-none mt-6 sm:mt-0 text-lead text-[var(--text-secondary)] max-w-3xl mb-6 sm:mb-8 animate-fade-in-up delay-100">
              {data.answerSnippet}
            </p>
            <div className="order-1 sm:order-none flex flex-wrap gap-3 sm:mb-10 animate-fade-in-up delay-125">
              {data.marcasAtendidas.map((marca) => (
                <span key={marca} className="px-3 py-1 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-full text-sm text-[var(--text-secondary)]">
                  {marca}
                </span>
              ))}
            </div>
            <div className="animate-fade-in-up delay-150">
              <CtaUnico local="hero" seg="automotivo" variante="grupo" />
              <MicrotextoCta className="mt-4 text-[var(--text-tertiary)]" />
            </div>
          </div>
        </div>
      </section>

      {/* Desafios */}
      <section className="section-lg bg-[var(--bg-surface)]">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-h2 mb-10">Desafios do grupo</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {data.desafios.map((d) => (
                <div key={d.titulo} className="card p-6">
                  <h3 className="text-h5 text-[var(--text-primary)] mb-3">{d.titulo}</h3>
                  <p className="text-body-sm text-[var(--text-secondary)]">{d.descricao}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Como atua */}
      <section className="section-lg">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-h2 mb-4">Como a IA atua no grupo</h2>
            <p className="text-body text-[var(--text-secondary)] mb-10 max-w-3xl">
              A implementação usa o Fykos, o produto que a Dexi Digital desenvolveu, sobre os sistemas que cada
              unidade já usa.{' '}
              <LinkEvento href="/o-fykos" evento={{ tipo: 'fykos_click' }} className={LINK_TEXTO}>
                Conhecer o Fykos →
              </LinkEvento>
            </p>
            <div className="space-y-8">
              {data.solucoes.map((s, i) => (
                <div key={s.titulo} className="card card-interactive p-8">
                  <div className="flex items-start gap-6">
                    <span className="text-number-lg text-display-gradient flex-shrink-0">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="text-h4 text-[var(--text-primary)] mb-3">{s.titulo}</h3>
                      <p className="text-[var(--text-secondary)] leading-relaxed">{s.descricao}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Onde está o valor */}
      <section className="section-lg bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-h2 mb-10">Onde está o valor</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {data.resultadosEsperados.map((r) => (
                <div key={r} className="card p-6">
                  <p className="text-body-sm font-medium text-[var(--text-primary)]">{r}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Como a Dexi Digital trabalha */}
      <section className="section-lg">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-h2 mb-6">Como a Dexi Digital trabalha</h2>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
              {data.comoTrabalha}
            </p>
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

      <ConteudosRelacionados caminho={`/setores/grupos/${data.slug}`} />

      <CtaFinal
        titulo="Descubra onde a IA vende no seu grupo."
        texto="Você conta como o grupo vende hoje. Nós apontamos onde a IA pode chegar mais perto da venda e dizemos com clareza se não fizer sentido."
        seg="automotivo"
        variante="grupo"
      />
    </main>
  );
}
