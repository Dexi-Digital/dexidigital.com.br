import Image from 'next/image';
import { LORRAYNE } from '@/lib/pessoas';

interface QuemConduzProps {
  /** `completa`: home, com bio e LinkedIn. `curta`: páginas de segmento. */
  variante?: 'completa' | 'curta';
  className?: string;
}

/** Quem conduz a conversa de 30 minutos. A seção só existe com a foto. */
export default function QuemConduz({ variante = 'completa', className = 'bg-[var(--bg-primary)]' }: QuemConduzProps) {
  const completa = variante === 'completa';
  return (
    <section id="quem-conduz" className={`section ${className}`} aria-labelledby="quem-conduz-titulo">
      <div className="container">
        <div className="max-w-4xl mx-auto grid md:grid-cols-[minmax(0,260px)_1fr] gap-8 md:gap-12 items-center">
          <div className="mx-auto w-full max-w-[260px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] aspect-[4/5] relative">
            <Image
              src={LORRAYNE.foto}
              alt={LORRAYNE.fotoAlt}
              fill
              sizes="(max-width: 768px) 260px, 260px"
              className="object-cover object-[50%_18%]"
            />
          </div>
          <div className="text-center md:text-left">
            <h2 id="quem-conduz-titulo" className={completa ? 'text-h2 mb-4' : 'text-h3 mb-4'}>
              Quem conduz a conversa
            </h2>
            <p className="text-h5 text-[var(--text-primary)]">{LORRAYNE.nome}</p>
            <p className="text-body-sm font-medium text-[var(--text-link)] mb-4">{LORRAYNE.cargo}</p>
            <p className="text-body text-[var(--text-secondary)]">
              {completa
                ? 'Lorrayne tem 10 anos em tecnologia e conduz a conversa inicial com cada empresa. Ela decide com você onde a IA chega mais perto da venda e acompanha a implementação até o resultado.'
                : 'Lorrayne tem 10 anos em tecnologia e conduz a conversa inicial.'}
            </p>
            {completa && (
              <p className="mt-4">
                <a
                  href={LORRAYNE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-[var(--text-link)] hover:underline"
                >
                  LinkedIn
                </a>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
