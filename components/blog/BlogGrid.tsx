'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

// Só os campos que o card usa. O `content` dos posts NAO entra aqui de
// proposito: serializar o corpo de 600 artigos no payload da pagina seria
// dezenas de MB para renderizar um resumo de 160 caracteres.
export interface BlogCard {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
}

const PAGE_SIZE = 12;

export function BlogGrid({ articles }: { articles: BlogCard[] }) {
  const [category, setCategory] = useState<string>('Todos');
  const [visible, setVisible] = useState(PAGE_SIZE);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const a of articles) counts.set(a.category, (counts.get(a.category) ?? 0) + 1);
    return [
      { name: 'Todos', count: articles.length },
      ...[...counts.entries()]
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count),
    ];
  }, [articles]);

  const filtered = useMemo(
    () => (category === 'Todos' ? articles : articles.filter((a) => a.category === category)),
    [articles, category]
  );

  const shown = filtered.slice(0, visible);
  const restante = filtered.length - shown.length;

  function trocarCategoria(nome: string) {
    setCategory(nome);
    setVisible(PAGE_SIZE); // volta ao topo da nova lista, senao a contagem vaza entre filtros
  }

  return (
    <>
      {/* No celular os filtros ficam numa linha só, rolável de lado, em vez de
          quebrar em três linhas (handoff mobile, 5.8). */}
      <div
        className="-mx-4 px-4 scroll-px-4 flex gap-2 mb-8 overflow-x-auto snap-x snap-proximity sm:mx-0 sm:px-0 sm:scroll-px-0 sm:flex-wrap sm:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="group"
        aria-label="Filtrar por categoria"
      >
        {categories.map((c) => {
          const ativa = c.name === category;
          return (
            <button
              key={c.name}
              type="button"
              onClick={() => trocarCategoria(c.name)}
              aria-pressed={ativa}
              className={`shrink-0 snap-start inline-flex min-h-11 items-center whitespace-nowrap px-4 rounded-full text-sm font-semibold transition-base border ${
                ativa
                  ? 'bg-[var(--color-primary-800)] text-white border-transparent'
                  : 'bg-[var(--bg-primary)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--color-primary-400)]'
              }`}
            >
              {c.name}
              <span className={`ml-2 text-xs ${ativa ? '' : 'text-[var(--text-tertiary)]'}`}>
                {c.count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Todos os cards vão no HTML; os que passam do "Carregar mais" ficam
            escondidos por CSS. Assim o crawler acha todo post a partir de /blog
            sem executar JS (antes só os 12 primeiros tinham link no HTML). */}
        {filtered.map((article, i) => (
          <article key={article.slug} className={`card card-interactive overflow-hidden ${i < visible ? '' : 'hidden'}`}>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 text-xs font-semibold bg-[var(--color-primary-100)] dark:bg-[var(--color-primary-900)]/30 text-[var(--color-primary-900)] dark:text-[var(--color-primary-300)] rounded-full">
                  {article.category}
                </span>
                <span className="text-xs text-[var(--text-tertiary)]">{article.readTime}</span>
              </div>
              <h2 className="text-h5 mb-3">{article.title}</h2>
              <p className="text-body-sm text-[var(--text-secondary)] mb-4">{article.excerpt}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-[var(--text-tertiary)]">
                  {new Date(article.date).toLocaleDateString('pt-BR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </span>
                <Link
                  href={`/blog/${article.slug}`}
                  className="min-h-11 text-sm font-semibold text-[var(--text-link)] hover:text-[var(--text-link-hover)] transition-base inline-flex items-center gap-1"
                >
                  Ler mais
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center gap-3" aria-live="polite">
        <p className="text-body-sm text-[var(--text-tertiary)]">
          {shown.length} de {filtered.length} {filtered.length === 1 ? 'artigo' : 'artigos'}
        </p>
        {restante > 0 && (
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
            className="btn btn-secondary"
          >
            Carregar mais {restante < PAGE_SIZE ? `(${restante})` : ''}
          </button>
        )}
      </div>
    </>
  );
}
