import CtaUnico, { MicrotextoCta } from '@/components/ui/CtaUnico';
import type { SegmentoCta, VarianteCta } from '@/lib/cta';

interface CtaFinalProps {
  titulo: string;
  texto?: string;
  seg?: SegmentoCta;
  variante?: VarianteCta;
}

/**
 * Faixa azul de encerramento, igual em todas as páginas: um H2, uma frase
 * opcional, o CTA único e o microtexto padrão.
 */
export default function CtaFinal({ titulo, texto, seg, variante }: CtaFinalProps) {
  return (
    <section id="cta" className="section-cta-premium text-white" aria-labelledby="cta-final-titulo">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 id="cta-final-titulo" className="text-display-lg text-white mb-4 text-balance">
            {titulo}
          </h2>
          {texto && <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">{texto}</p>}
          <div className={texto ? '' : 'mt-8'}>
            <CtaUnico local="cta-final" seg={seg} variante={variante} />
          </div>
          <MicrotextoCta className="mt-4 text-white/80" />
        </div>
      </div>
    </section>
  );
}
