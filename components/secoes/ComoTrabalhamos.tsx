import Link from 'next/link';

export interface Passo {
  titulo: string;
  texto: string;
}

/**
 * Os três passos do método, na versão curta do handoff mobile (10.4). O
 * terceiro muda por segmento: o que se mede na concessionária (visita e venda)
 * não é o que se mede na clínica (agendamentos e retornos). A versão completa
 * fica em /metodologia.
 */
export function passosDoMetodo(medimos = 'visita, agendamento e venda'): Passo[] {
  return [
    {
      titulo: 'Decidimos onde',
      texto: 'Entendemos como você vende e escolhemos onde a IA entra primeiro.',
    },
    {
      titulo: 'Implementamos com o que você já usa',
      texto: 'CRM, WhatsApp, agenda ou ERP, com regras claras e a sua equipe no controle.',
    },
    {
      titulo: 'Prestamos contas em resultado',
      texto: `Você vê ${medimos}. O que não funcionou, a gente diz.`,
    },
  ];
}

interface ComoTrabalhamosProps {
  titulo?: string;
  passos?: Passo[];
  link?: { href: string; texto: string };
  className?: string;
}

/**
 * No celular cada passo é uma linha compacta (número, título e uma a duas
 * linhas de texto); a partir do tablet, três cartões lado a lado.
 */
export default function ComoTrabalhamos({
  titulo = 'Como a gente trabalha',
  passos = passosDoMetodo(),
  link,
  className = 'bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]',
}: ComoTrabalhamosProps) {
  return (
    <section id="como-trabalhamos" className={`section ${className}`} aria-labelledby="como-trabalhamos-titulo">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <div className="section-header text-center">
            <h2 id="como-trabalhamos-titulo" className="text-h2">
              {titulo}
            </h2>
          </div>
          <ol className="grid md:grid-cols-3 gap-3 md:gap-6">
            {passos.map((passo, i) => (
              <li key={passo.titulo} className="card flex items-start gap-4 p-4 md:block md:p-8 text-left">
                <span
                  className="md:hidden flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-100)] text-sm font-bold text-[#0D47A1] dark:bg-[var(--color-primary-900)]/40 dark:text-[var(--color-primary-300)]"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div>
                  <p className="hidden md:block text-overline mb-3">Passo {i + 1}</p>
                  <h3 className="text-h5 mb-1 md:mb-2">
                    <span className="sr-only md:hidden">Passo {i + 1}: </span>
                    {passo.titulo}
                  </h3>
                  <p className="text-body-sm text-[var(--text-secondary)]">{passo.texto}</p>
                </div>
              </li>
            ))}
          </ol>
          {link && (
            <p className="mt-6 md:mt-8 text-center">
              <Link
                href={link.href}
                className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--text-link)] hover:underline"
              >
                {link.texto}
              </Link>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
