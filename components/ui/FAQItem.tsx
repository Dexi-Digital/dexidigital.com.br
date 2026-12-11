import Link from 'next/link';

interface FAQItemProps {
  question: string;
  answer: string;
  /** Link de texto mostrado depois da resposta. */
  link?: { href: string; texto: string };
  /**
   * Itens com o mesmo grupo formam um acordeão exclusivo: abrir um fecha o
   * outro (atributo `name` do <details>).
   */
  grupo?: string;
}

/**
 * Pergunta frequente em <details>/<summary> nativo (handoff mobile, 10.13):
 * fechada por padrão, abre sem JavaScript, o estado aberto/fechado é anunciado
 * pelo próprio navegador e a resposta continua no HTML para busca e leitores.
 * A pergunta tem pelo menos 48 px de altura de toque.
 */
export default function FAQItem({ question, answer, link, grupo = 'faq' }: FAQItemProps) {
  return (
    <details name={grupo} className="group border-b border-[var(--border-subtle)] last:border-0">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 md:py-5 text-left rounded-lg transition-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-500)] focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
        <span className="text-h5 text-[var(--text-primary)] group-hover:text-[var(--color-primary-600)] transition-base">
          {question}
        </span>
        <svg
          className="h-6 w-6 shrink-0 text-[var(--color-primary-600)] transition-transform duration-200 group-open:rotate-180"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </summary>
      <div className="pb-6 pr-8">
        <p className="text-body-sm text-[var(--text-secondary)]">{answer}</p>
        {link && (
          <p className="mt-2">
            <Link
              href={link.href}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--text-link)] hover:underline"
            >
              {link.texto}
            </Link>
          </p>
        )}
      </div>
    </details>
  );
}
