import Image from 'next/image';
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
 *
 * `hero-pagina` compacta o hero abaixo de 640 px (handoff mobile, 4.3): topo
 * de 20 px, título de 30 a 36 px e subtítulo de 16,5 px, para o botão caber na
 * primeira dobra até no iPhone SE dentro do Instagram (375×567). As regras
 * ficam no fim do globals.css.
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
        <p className="hero-subtitulo text-lead text-[var(--text-secondary)] max-w-2xl mx-auto">{subtitulo}</p>
        {comBotao && (
          <div className="hero-acao mt-8">
            <CtaUnico local="hero" seg={seg} />
            <MicrotextoCta className="mt-4 text-[var(--text-secondary)]" />
          </div>
        )}
        {children}
      </div>
    </div>
  );

  if (comImagem) {
    // A imagem é <img> com prioridade, e não fundo em CSS: assim o navegador a
    // encontra no HTML e o LCP não espera o CSS (handoff mobile, 4.8). As duas
    // versões vão no HTML; o tema mostra uma (classe .dark no <html>).
    return (
      <section
        id="hero"
        className="hero-pagina relative overflow-hidden bg-[var(--bg-primary)] py-16 md:py-24 border-b border-[var(--border-subtle)]"
      >
        <Image
          src="/images/hero/home-hero-light.webp"
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="hero-img-bg hero-img-bg--light"
        />
        <Image
          src="/images/hero/home-hero-dark.webp"
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="hero-img-bg hero-img-bg--dark"
        />
        <div className="hero-img-scrim" aria-hidden="true" />
        {conteudo}
      </section>
    );
  }
  return (
    <section
      id="hero"
      className="hero-pagina section-hero-premium py-16 md:py-24 border-b border-[var(--border-subtle)]"
    >
      {conteudo}
    </section>
  );
}
