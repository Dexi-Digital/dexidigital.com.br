'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { trackCTAClick, trackDoorClick, trackFykosClick } from '@/lib/tracking';
import type { LocalCta, SegmentoCta } from '@/lib/cta';

type Evento =
  /** Clique numa das três portas da home. */
  | { tipo: 'door_click'; segmento: SegmentoCta }
  /** Clique em qualquer link para o Fykos (a página de origem sai da URL). */
  | { tipo: 'fykos_click' }
  /** Link de texto para /contato (o mesmo `cta_click` do botão, com o local do link). */
  | { tipo: 'cta_click'; local: LocalCta; segmento: SegmentoCta; rotulo: string };

interface LinkEventoProps {
  href: string;
  evento: Evento;
  className?: string;
  children: React.ReactNode;
}

/**
 * Link de texto que registra um evento no GA ao ser clicado. Links de
 * navegação (portas, "Conhecer o Fykos") são links, nunca botões: o único
 * botão do site é o CtaUnico.
 */
export default function LinkEvento({ href, evento, className = '', children }: LinkEventoProps) {
  const pathname = usePathname();
  const aoClicar = () => {
    if (evento.tipo === 'door_click') trackDoorClick(evento.segmento);
    else if (evento.tipo === 'cta_click') trackCTAClick('cta_texto', evento.local, evento.segmento, evento.rotulo);
    else trackFykosClick(pathname || '/');
  };

  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener" className={className} onClick={aoClicar}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} onClick={aoClicar}>
      {children}
    </Link>
  );
}
