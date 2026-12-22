import Image from 'next/image';
import Link from 'next/link';
import { buildMeta } from '@/lib/seo/meta';
import { FAQSchema } from '@/components/seo/FAQSchema';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { BIG_BANG_DA_IA as livro, caminhoLivro, schemaLivro, tituloCompleto } from '@/lib/livros';
import AmostraForm from './AmostraForm';

const caminho = caminhoLivro(livro);
const ebook = livro.edicoes.find((e) => e.formato === 'EBook')!;
const impresso = livro.edicoes.find((e) => e.formato === 'Paperback')!;

export const metadata = buildMeta({
  title: 'O Big Bang da IA: livro sobre IA nas empresas',
  description:
    'Livro de Lorrayne Paraiso, CTO da Dexi Digital, sobre IA como infraestrutura: casos de Itaú, TIM e SulAmérica, riscos e governança. Capítulo 4 grátis.',
  path: caminho,
  type: 'book',
  image: livro.imagemOg,
  authors: [livro.autora.linkedin],
  isbn: impresso.isbn,
  releaseDate: livro.publicadoEm,
  tags: livro.temas,
  keywords: [
    'O Big Bang da IA',
    'livro O Big Bang da IA',
    'Lorrayne Paraiso',
    'livro sobre inteligência artificial',
    'livro de IA para gestores',
    'IA nas empresas',
    'governança de IA',
    'custo da decisão',
  ],
});

const dataPublicacao = new Date(`${livro.publicadoEm}T12:00:00-03:00`).toLocaleDateString('pt-BR', {
  month: 'long',
  year: 'numeric',
});

const linkExterno = { target: '_blank', rel: 'noopener noreferrer' } as const;

export default function LivroBigBangDaIAPage() {
  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaLivro(livro)) }} />
      <FAQSchema faqs={livro.faq} pageName={livro.titulo} />
      <BreadcrumbSchema trilha={[{ nome: livro.titulo, url: caminho }]} />

      {/* Hero: resposta direta logo abaixo do H1 (é o trecho que buscador e IA citam). */}
      <section className="section-hero-premium py-20 md:py-28 border-b border-[var(--border-subtle)]">
        <div className="container">
          <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_320px] gap-12 items-center">
            <div>
              <nav aria-label="Trilha" className="text-sm text-[var(--text-tertiary)] mb-6">
                <Link href="/" className="hover:text-[var(--color-primary-500)]">
                  Home
                </Link>
                <span className="mx-2">/</span>
                <span className="text-[var(--text-secondary)]">{livro.titulo}</span>
              </nav>
              <p className="text-overline mb-4">LIVRO</p>
              <h1 className="text-display-xl md:text-display-2xl text-[var(--text-primary)] mb-4">{livro.titulo}</h1>
              <p className="text-h4 font-normal text-[var(--text-secondary)] mb-6">{livro.subtitulo}</p>
              <p className="text-body-sm text-[var(--text-tertiary)] mb-6">
                de{' '}
                <a href="#autora" className="font-semibold text-[var(--text-primary)] hover:text-[var(--color-primary-500)]">
                  {livro.autora.nome}
                </a>
                , {livro.autora.cargo.charAt(0).toLowerCase() + livro.autora.cargo.slice(1)} · publicado em {dataPublicacao}
              </p>
              <p className="text-lead text-[var(--text-secondary)] mb-8">{livro.resposta}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={ebook.url} {...linkExterno} className="btn btn-primary">
                  Comprar na Amazon
                </a>
                <a href="#amostra" className="btn btn-secondary">
                  Ler o capítulo 4 grátis
                </a>
              </div>
            </div>
            <div className="mx-auto w-56 md:w-full">
              <Image
                src={livro.capa.url}
                width={livro.capa.width}
                height={livro.capa.height}
                alt={livro.capa.alt}
                priority
                sizes="(min-width: 768px) 320px, 224px"
                className="rounded-md shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* A tese */}
      <section className="section bg-[var(--bg-surface)]" aria-labelledby="tese">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 id="tese" className="text-h2 mb-6">
              A tese do livro
            </h2>
            <blockquote className="border-l-4 border-[var(--color-primary-500)] pl-6 text-lg text-[var(--text-primary)] leading-relaxed">
              <p>{livro.tese}</p>
            </blockquote>
            <p className="mt-6 text-[var(--text-secondary)] leading-relaxed">
              Por isso o livro não trata a IA como espetáculo. Ele a coloca numa sequência histórica e olha para onde ela
              já tem consequência: no atendimento, no backoffice e na tomada de decisão. Também discute os limites da
              tecnologia, como alucinação, viés, governança, supervisão humana e risco.
            </p>
          </div>
        </div>
      </section>

      {/* Capítulos */}
      <section className="section-lg" aria-labelledby="capitulos">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 id="capitulos" className="text-h2 mb-3">
              Os 12 capítulos
            </h2>
            <p className="text-[var(--text-secondary)] mb-8">
              Do porquê da mudança (capítulos 1 a 3) aos casos e riscos (4 a 6), à reorganização das empresas (7 a 10)
              e ao papel da liderança (11 e 12).
            </p>
            <ol className="space-y-5">
              {livro.capitulos.map((c) => (
                <li key={c.numero} className="flex gap-4">
                  <span className="text-lg font-semibold tabular-nums text-[var(--text-link)] w-8 shrink-0 text-right">
                    {c.numero}
                  </span>
                  <div>
                    <h3 className="text-h5 text-[var(--text-primary)]">
                      {c.titulo}
                      {c.numero === livro.amostra.capitulo && (
                        <a href="#amostra" className="ml-2 align-middle text-xs font-semibold uppercase tracking-wide text-[var(--text-link)] hover:underline">
                          grátis
                        </a>
                      )}
                    </h3>
                    <p className="text-body-sm text-[var(--text-secondary)]">{c.resumo}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Casos do capítulo 4, com fonte */}
      <section className="section-lg bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]" aria-labelledby="casos">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h2 id="casos" className="text-h2 mb-3">
              Onde a IA já gera valor no Brasil
            </h2>
            <p className="text-[var(--text-secondary)] mb-8 max-w-3xl">
              O Capítulo 4 reúne casos de empresas brasileiras com números divulgados pelas próprias empresas ou por
              seus fornecedores. Alguns deles:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm border-collapse">
                <caption className="sr-only">Casos de IA em empresas brasileiras citados no Capítulo 4</caption>
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] text-[var(--text-primary)]">
                    <th scope="col" className="py-3 pr-4 font-semibold">Empresa</th>
                    <th scope="col" className="py-3 pr-4 font-semibold">Como usa IA</th>
                    <th scope="col" className="py-3 pr-4 font-semibold">Resultado divulgado</th>
                    <th scope="col" className="py-3 font-semibold">Fonte</th>
                  </tr>
                </thead>
                <tbody className="text-[var(--text-secondary)] align-top">
                  {livro.casos.map((c) => (
                    <tr key={c.empresa} className="border-b border-[var(--border-subtle)]">
                      <th scope="row" className="py-4 pr-4 font-semibold text-[var(--text-primary)]">
                        {c.empresa}
                        <span className="block text-xs font-normal text-[var(--text-tertiary)]">{c.setor}</span>
                      </th>
                      <td className="py-4 pr-4">{c.oQueAIaFaz}</td>
                      <td className="py-4 pr-4">{c.resultado}</td>
                      <td className="py-4">
                        <a href={c.fonte.url} {...linkExterno} className="underline hover:text-[var(--color-primary-500)]">
                          {c.fonte.nome}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-[var(--text-secondary)] max-w-3xl">
              O capítulo também traz um caso da Dexi Digital no atendimento comercial de uma concessionária e fecha
              com o padrão que se repete entre todos: a IA gera valor quando reduz o tempo entre informação e ação, em
              operações com muito volume, contexto e repetição.
            </p>
          </div>
        </div>
      </section>

      {/* Amostra */}
      <section id="amostra" className="section-lg scroll-mt-24" aria-labelledby="amostra-titulo">
        <div className="container">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-overline mb-3">AMOSTRA GRATUITA</p>
              <h2 id="amostra-titulo" className="text-h2 mb-4">
                Leia o Capítulo 4 de graça
              </h2>
              <p className="text-[var(--text-secondary)] mb-4">
                Receba por e-mail um PDF com o Prefácio e o Capítulo 4, &quot;Onde a IA Já Gera Valor no Brasil&quot;,
                com as referências de cada caso.
              </p>
              <h3 className="text-h5 text-[var(--text-primary)] mb-2">Para quem é o livro</h3>
              <ul className="list-disc pl-5 space-y-1 text-[var(--text-secondary)]">
                {livro.paraQuem.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <AmostraForm />
          </div>
        </div>
      </section>

      {/* Ficha técnica: lista de definição, fácil de extrair por buscador e IA. */}
      <section className="section bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]" aria-labelledby="ficha">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 id="ficha" className="text-h2 mb-6">
              Ficha técnica
            </h2>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm">
              <dt className="font-semibold text-[var(--text-primary)]">Título</dt>
              <dd className="text-[var(--text-secondary)]">{tituloCompleto(livro)}</dd>
              <dt className="font-semibold text-[var(--text-primary)]">Autora</dt>
              <dd className="text-[var(--text-secondary)]">{livro.autora.nome}</dd>
              <dt className="font-semibold text-[var(--text-primary)]">Publicação</dt>
              <dd className="text-[var(--text-secondary)]">
                <time dateTime={livro.publicadoEm}>{dataPublicacao}</time>
              </dd>
              <dt className="font-semibold text-[var(--text-primary)]">Idioma</dt>
              <dd className="text-[var(--text-secondary)]">Português (Brasil)</dd>
              <dt className="font-semibold text-[var(--text-primary)]">Conteúdo</dt>
              <dd className="text-[var(--text-secondary)]">12 capítulos, Prefácio, Mensagem Final e Referências</dd>
              {livro.edicoes.map((e) => (
                <div key={e.asin} className="contents">
                  <dt className="font-semibold text-[var(--text-primary)]">{e.nome}</dt>
                  <dd className="text-[var(--text-secondary)]">
                    <a href={e.url} {...linkExterno} className="underline hover:text-[var(--color-primary-500)]">
                      {e.loja}
                    </a>
                    {e.paginas ? `, ${e.paginas} páginas` : ''}
                    {e.isbn ? `, ISBN ${e.isbn}` : ''}, ASIN {e.asin}.{e.observacao ? ` ${e.observacao}` : ''}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Autora */}
      <section id="autora" className="section-lg scroll-mt-24" aria-labelledby="autora-titulo">
        <div className="container">
          <div className="max-w-4xl mx-auto grid sm:grid-cols-[160px_1fr] gap-8 items-start">
            <Image
              src={livro.autora.foto}
              width={160}
              height={160}
              alt={`Foto de ${livro.autora.nome}`}
              className="rounded-full object-cover w-40 h-40 mx-auto"
            />
            <div>
              <h2 id="autora-titulo" className="text-h2 mb-1">
                Sobre a autora
              </h2>
              <p className="text-[var(--text-link)] font-semibold mb-4">
                {livro.autora.nome} · {livro.autora.cargo}
              </p>
              <p className="text-[var(--text-secondary)] mb-4 leading-relaxed">{livro.autora.bio}</p>
              <p className="text-sm">
                <a href={livro.autora.linkedin} {...linkExterno} className="font-semibold text-[var(--text-link)] hover:underline">
                  LinkedIn
                </a>
                <span className="mx-2 text-[var(--text-tertiary)]">·</span>
                <Link href="/sobre" className="font-semibold text-[var(--text-link)] hover:underline">
                  Quem somos na Dexi Digital
                </Link>
                <span className="mx-2 text-[var(--text-tertiary)]">·</span>
                <Link href="/o-fykos" className="font-semibold text-[var(--text-link)] hover:underline">
                  O Fykos
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-lg bg-[var(--bg-surface)] border-t border-[var(--border-subtle)]" aria-labelledby="faq">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 id="faq" className="text-h2 mb-8">
              Perguntas frequentes
            </h2>
            <div className="space-y-4">
              {livro.faq.map((f) => (
                <details key={f.question} className="card p-6 group">
                  <summary className="cursor-pointer text-h5 text-[var(--text-primary)] list-none flex items-center justify-between">
                    <h3 className="text-h5">{f.question}</h3>
                    <svg
                      className="w-5 h-5 text-[var(--color-primary-500)] transition-transform group-open:rotate-180 flex-shrink-0 ml-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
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

      {/* CTA final */}
      <section className="section-lg border-t border-[var(--border-subtle)]">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-h2 mb-4">Leia o livro completo</h2>
            <p className="text-lead text-[var(--text-secondary)] mb-8">
              eBook na Amazon.com.br, também no Kindle Unlimited, e livro impresso na Amazon.com.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={ebook.url} {...linkExterno} className="btn btn-primary">
                eBook Kindle
              </a>
              <a href={impresso.url} {...linkExterno} className="btn btn-secondary">
                Livro impresso
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
