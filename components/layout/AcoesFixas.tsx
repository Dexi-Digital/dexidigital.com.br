'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { hrefCta, segmentoDoCaminho, ROTULO_CTA_CURTO } from '@/lib/cta';
import { urlWhatsApp } from '@/lib/whatsapp';
import { trackCTAClick, trackWhatsAppClick } from '@/lib/tracking';
import { EVENTO_MENU } from '@/lib/eventos-ui';

// Páginas sem a barra do celular: o formulário já é a ação (/contato), a
// página tem ação própria (/instagram, /ai-festival) ou é texto legal.
const SEM_BARRA = [
  '/contato',
  '/instagram',
  '/ai-festival',
  '/politica-de-privacidade',
  '/termos-de-uso',
  '/politica-de-privacidade-fykos',
  '/termos-de-uso-fykos',
];

function semBarra(pathname: string): boolean {
  return SEM_BARRA.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

function IconeWhatsApp({ className }: { className: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/**
 * Ações fixas na tela.
 *
 * Abaixo de 640 px: a barra inferior única do handoff mobile (seção 11), com o
 * CTA curto e o WhatsApp lado a lado. Ela substitui o WhatsApp flutuante e a
 * barra antiga, que no celular cobriam texto, botão e campo. A barra:
 * - só entra depois que o botão do hero sai da tela por cima (ou depois de
 *   rolar 0,6 tela, em páginas sem botão no topo);
 * - some quando qualquer botão primário (`data-cta-primario`) está visível,
 *   para nunca haver dois botões iguais na tela;
 * - some com o menu aberto e com um campo de formulário em foco (teclado);
 * - oculta, fica `inert` e `visibility: hidden` (fora do foco e do leitor).
 *
 * A partir de 640 px nada muda: o WhatsApp flutuante continua no canto.
 */
export default function AcoesFixas() {
  const pathname = usePathname() || '/';
  const segmento = segmentoDoCaminho(pathname);
  const temBarra = !semBarra(pathname);

  const [rolou, setRolou] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);
  const [campoEmFoco, setCampoEmFoco] = useState(false);
  const [pronto, setPronto] = useState(false);

  const calcular = useCallback(() => {
    const altura = window.innerHeight;
    const primarios = Array.from(document.querySelectorAll<HTMLElement>('[data-cta-primario]'));
    const algumVisivel = primarios.some((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.bottom > 0 && r.top < altura;
    });
    const hero = primarios.find((el) => el.dataset.ctaPrimario === 'hero' && el.getBoundingClientRect().width > 0);
    const passou = hero ? hero.getBoundingClientRect().bottom < 0 : window.scrollY > altura * 0.6;
    setRolou(passou && !algumVisivel);
  }, []);

  useEffect(() => {
    let quadro = 0;
    const agendar = () => {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(calcular);
    };
    agendar();
    window.addEventListener('scroll', agendar, { passive: true });
    window.addEventListener('resize', agendar);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener('scroll', agendar);
      window.removeEventListener('resize', agendar);
    };
  }, [pathname, calcular]);

  useEffect(() => {
    const aoMudarMenu = (e: Event) => setMenuAberto(Boolean((e as CustomEvent<boolean>).detail));
    const aoFocar = (e: FocusEvent) => {
      const alvo = e.target as HTMLElement | null;
      setCampoEmFoco(Boolean(alvo?.matches?.('input, textarea, select')));
    };
    const aoDesfocar = () => setCampoEmFoco(false);
    window.addEventListener(EVENTO_MENU, aoMudarMenu);
    document.addEventListener('focusin', aoFocar);
    document.addEventListener('focusout', aoDesfocar);
    return () => {
      window.removeEventListener(EVENTO_MENU, aoMudarMenu);
      document.removeEventListener('focusin', aoFocar);
      document.removeEventListener('focusout', aoDesfocar);
    };
  }, []);

  // Reserva espaço no fim do rodapé para a barra (só no celular, pelo CSS).
  useEffect(() => {
    document.body.dataset.bar = temBarra ? 'true' : 'false';
  }, [temBarra]);

  // O WhatsApp do desktop entra um instante depois da página, para não disputar o carregamento.
  useEffect(() => {
    const timer = setTimeout(() => setPronto(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const barraVisivel = temBarra && rolou && !menuAberto && !campoEmFoco;

  return (
    <>
      {temBarra && (
        <div className="barra-celular" data-visivel={barraVisivel ? 'true' : 'false'} inert={!barraVisivel}>
          <Link
            href={hrefCta('bar_mobile', segmento)}
            className="barra-celular__cta"
            onClick={() => trackCTAClick('cta_unico', 'bar_mobile', segmento, ROTULO_CTA_CURTO)}
          >
            {ROTULO_CTA_CURTO}
          </Link>
          <a
            href={urlWhatsApp(segmento)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar com a Dexi Digital no WhatsApp"
            className="barra-celular__whatsapp"
            onClick={() => trackWhatsAppClick('bar_mobile', 'cta_unico')}
          >
            <IconeWhatsApp className="h-7 w-7" />
          </a>
        </div>
      )}

      <a
        href={urlWhatsApp(segmento)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a Dexi Digital no WhatsApp"
        title="Falar com a Dexi Digital no WhatsApp"
        onClick={() => trackWhatsAppClick('whatsapp-flutuante', 'cta_unico')}
        className={`fixed bottom-5 right-5 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg transition-all duration-300 ease-out hover:scale-110 hover:bg-[#128C7E] hover:shadow-xl sm:flex md:h-16 md:w-16 ${
          pronto ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        <IconeWhatsApp className="h-7 w-7 text-white md:h-8 md:w-8" />
      </a>
    </>
  );
}
