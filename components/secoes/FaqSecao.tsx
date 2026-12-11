import FAQItem from '@/components/ui/FAQItem';
import { FAQSchema } from '@/components/seo/FAQSchema';

export interface PerguntaFaq {
  question: string;
  answer: string;
  /** Link de texto mostrado depois da resposta. */
  link?: { href: string; texto: string };
}

interface FaqSecaoProps {
  titulo?: string;
  itens: PerguntaFaq[];
  className?: string;
}

/**
 * FAQ em accordion com o FAQPage em JSON-LD. As duas coisas saem da mesma
 * lista, para o que o buscador lê ser igual ao que o visitante vê.
 */
export default function FaqSecao({
  titulo = 'Perguntas frequentes',
  itens,
  className = 'bg-[var(--bg-secondary)]',
}: FaqSecaoProps) {
  return (
    <section id="faq" className={`section ${className}`} aria-labelledby="faq-titulo">
      <FAQSchema faqs={itens.map(({ question, answer }) => ({ question, answer }))} pageName="Dexi Digital" />
      <div className="container">
        <div className="max-w-3xl mx-auto">
          <div className="section-header text-center">
            <h2 id="faq-titulo" className="text-h2">
              {titulo}
            </h2>
          </div>
          <div className="card divide-y divide-[var(--border-subtle)] text-left px-6 md:px-8">
            {itens.map((item) => (
              <FAQItem key={item.question} question={item.question} answer={item.answer} link={item.link} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
