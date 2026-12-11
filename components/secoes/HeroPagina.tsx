import CtaUnico, { MicrotextoCta } from '@/components/ui/CtaUnico';
import type { SegmentoCta } from '@/lib/cta';

interface HeroPaginaProps {
  eyebrow: string;
  titulo: React.ReactNode;
  subtitulo: string;
  seg?: SegmentoCta;
  /** /contato não tem botão no hero: o formulário já está na tela. */
  comBotao?: boolean;
  /** Fundo por imagem (home). As demais páginas usam o fundo padrão. */
  comImagem?: boolean;
  /** Conteúdo abaixo do microtexto (faixa de confiança, link de volta). */
  children?: React.ReactNode;
  /** Conteúdo acima do eyebrow (link "← Ver todas…"). */
  antes?: React.ReactNode;
}

/**
 * Hero padrão do reposicionamento: eyebrow, H1, subtítulo, o CTA único e o
 * microtexto. Um botão só, sem ação secundária.
 */
export default function HeroPagina({
  eyebrow,
  titulo,
  subtitulo,
  seg = 'geral',
  comBotao = true,
  comImagem = false,
  children,
  antes,
}: HeroPaginaProps) {
  const conteudo = (
    <div className="container relative z-10">
      <div className="max-w-3xl mx-auto text-center">
        {antes}
        <p className="text-overline mb-4">{eyebrow}</p>
        <h1 className="text-display-xl text-[var(--text-primary)] mb-6 text-balance">{titulo}</h1>
        <p className="text-lead text-[var(--text-secondary)] max-w-2xl mx-auto">{subtitulo}</p>
        {comBotao && (
          <div className="mt-8">
            <CtaUnico local="hero" seg={seg} />
            <MicrotextoCta className="mt-4 text-[var(--text-secondary)]" />
          </div>
        )}
        {children}
      </div>
    </div>
  );

  if (comImagem) {
    return (
      <section
        id="hero"
        className="relative overflow-hidden bg-[var(--bg-primary)] py-16 md:py-24 border-b border-[var(--border-subtle)]"
      >
        <div className="hero-img-bg hero-img-bg--light" aria-hidden="true" />
        <div className="hero-img-bg hero-img-bg--dark" aria-hidden="true" />
        <div className="hero-img-scrim" aria-hidden="true" />
        {conteudo}
      </section>
    );
  }
  return (
    <section id="hero" className="section-hero-premium py-16 md:py-24 border-b border-[var(--border-subtle)]">
      {conteudo}
    </section>
  );
}
