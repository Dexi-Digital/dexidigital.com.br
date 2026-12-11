'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { trackCTAClick } from '@/lib/tracking';
import {
  hrefCta,
  rotuloCta,
  segmentoDoCaminho,
  ROTULO_CTA_CURTO,
  MICROTEXTO_CTA,
  type LocalCta,
  type SegmentoCta,
  type VarianteCta,
} from '@/lib/cta';

interface CtaUnicoProps {
  /** Onde o botão está na página: vai em `?cta=` e em `cta_location`. */
  local: LocalCta;
  /** Segmento da página. Sem ele, sai do caminho da URL. */
  seg?: SegmentoCta;
  /** Rótulo curto: só no header e no botão fixo do celular. */
  curto?: boolean;
  /** Páginas de perfil de grupo: "no meu grupo". */
  variante?: VarianteCta;
  /** Tamanho menor, para o header. A cor e o estilo não mudam. */
  compacto?: boolean;
  className?: string;
}

/**
 * O único botão de ação do site. Um estilo só (`btn-money`), um destino só
 * (/contato com `?cta=` e `?seg=`) e um evento só (`cta_click`).
 */
export default function CtaUnico({ local, seg, curto = false, variante, compacto = false, className = '' }: CtaUnicoProps) {
  const pathname = usePathname();
  const segmento = seg ?? segmentoDoCaminho(pathname);
  const rotulo = curto ? ROTULO_CTA_CURTO : rotuloCta(segmento, variante);

  return (
    <Link
      href={hrefCta(local, segmento)}
      className={`btn btn-money ${compacto ? 'text-sm' : 'btn-lg max-w-full whitespace-normal leading-snug'} text-center ${className}`}
      onClick={() => trackCTAClick('cta_unico', local, segmento, rotulo)}
    >
      {rotulo}
    </Link>
  );
}

/** Microtexto padrão que acompanha o botão no hero e no bloco final. */
export function MicrotextoCta({ className = '' }: { className?: string }) {
  return <p className={`text-body-sm ${className}`}>{MICROTEXTO_CTA}</p>;
}
