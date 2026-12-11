'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/components/ThemeProvider';
import CtaUnico from '@/components/ui/CtaUnico';
import { EVENTO_MENU } from '@/lib/eventos-ui';

// Menu do reposicionamento de dez/2026: as três portas de entrada, a prova e
// quem é a empresa. Fykos, guias, glossário e FAQ ficam no rodapé.
const navigation = [
  { name: 'Concessionárias', href: '/automotivo' },
  { name: 'Construtoras', href: '/construtoras' },
  { name: 'Clínicas', href: '/clinicas' },
  { name: 'Cases', href: '/cases' },
  { name: 'Sobre', href: '/sobre' },
  { name: 'Blog', href: '/blog' },
];

const linkDesktop =
  'px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-base rounded-lg hover:bg-[var(--overlay-subtle)]';

// Itens do menu do celular com 48 px de altura (handoff mobile, 4.4).
const linkMobile =
  'flex min-h-12 items-center px-3 text-base font-medium text-[var(--text-secondary)] hover:text-[var(--color-primary-600)] hover:bg-[var(--overlay-subtle)] rounded-lg transition-base';

function IconeTema({ escuro }: { escuro: boolean }) {
  return escuro ? (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ) : (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
  );
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const escuro = resolvedTheme === 'dark';
  const rotuloTema = escuro ? 'Mudar para tema claro' : 'Mudar para tema escuro';
  const pathname = usePathname();
  const cabecalho = useRef<HTMLElement | null>(null);
  const botaoMenu = useRef<HTMLButtonElement | null>(null);

  // Fecha o menu. `devolverFoco` leva o foco de volta ao botão (Esc, toque fora).
  const fecharMenu = useCallback((devolverFoco = false) => {
    setMobileMenuOpen(false);
    if (devolverFoco) botaoMenu.current?.focus();
  }, []);

  // Navegar fecha o menu.
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Menu aberto: a página não rola por baixo, Esc e toque fora fecham, e a
  // barra inferior do celular se esconde (ouve EVENTO_MENU).
  useEffect(() => {
    window.dispatchEvent(new CustomEvent(EVENTO_MENU, { detail: mobileMenuOpen }));
    if (!mobileMenuOpen) return;

    const overflowAntes = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') fecharMenu(true);
    };
    const aoTocar = (e: PointerEvent) => {
      if (cabecalho.current && !cabecalho.current.contains(e.target as Node)) fecharMenu(true);
    };
    document.addEventListener('keydown', aoTeclar);
    document.addEventListener('pointerdown', aoTocar);
    return () => {
      document.body.style.overflow = overflowAntes;
      document.removeEventListener('keydown', aoTeclar);
      document.removeEventListener('pointerdown', aoTocar);
    };
  }, [mobileMenuOpen, fecharMenu]);

  return (
    <header ref={cabecalho} className="cabecalho-site border-b border-[var(--border-subtle)] sticky top-0 z-50 transition-base">
      <nav className="container mx-auto px-4 py-3" aria-label="Principal">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="flex min-h-11 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-500)] rounded-lg transition-base"
            >
              <div className="relative h-10 w-auto">
                <Image
                  src={escuro ? '/images/brand/Dexi White logo Transparent bg.svg' : '/images/brand/logo.svg'}
                  alt="Dexi Digital"
                  width={180}
                  height={48}
                  className="h-full w-auto object-contain"
                  priority
                  style={{ maxHeight: '40px' }}
                />
              </div>
            </Link>
          </div>

          {/* Botão do menu no celular: 44×44 px */}
          <div className="flex lg:hidden">
            <button
              ref={botaoMenu}
              type="button"
              className="-mr-1.5 inline-flex h-11 w-11 items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-base rounded-lg hover:bg-[var(--overlay-subtle)]"
              onClick={() => setMobileMenuOpen((aberto) => !aberto)}
              aria-expanded={mobileMenuOpen}
              aria-controls="menu-celular"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                )}
              </svg>
            </button>
          </div>

          {/* Navegação no desktop */}
          <div className="hidden lg:flex lg:items-center lg:gap-1">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className={linkDesktop}>
                {item.name}
              </Link>
            ))}
          </div>

          {/* Tema e CTA no desktop */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={() => setTheme(escuro ? 'light' : 'dark')}
              className="p-2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-base rounded-lg hover:bg-[var(--overlay-subtle)]"
              aria-label={rotuloTema}
            >
              <IconeTema escuro={escuro} />
            </button>
            <CtaUnico local="header" curto compacto />
          </div>
        </div>

        {/* Menu no celular: os mesmos seis itens */}
        {mobileMenuOpen && (
          <div
            id="menu-celular"
            className="lg:hidden mt-3 max-h-[calc(100svh-5rem)] overflow-y-auto overscroll-contain border-t border-[var(--border-subtle)] pt-3 pb-4 animate-fade-in-down"
          >
            <div className="space-y-1">
              {navigation.map((item) => (
                <Link key={item.href} href={item.href} className={linkMobile} onClick={() => fecharMenu()}>
                  {item.name}
                </Link>
              ))}

              <div className="pt-3 px-2 space-y-3">
                <button
                  type="button"
                  onClick={() => setTheme(escuro ? 'light' : 'dark')}
                  className="w-full flex min-h-12 items-center justify-center gap-2 px-3 text-base font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--overlay-subtle)] rounded-lg transition-base"
                  aria-label={rotuloTema}
                >
                  <IconeTema escuro={escuro} />
                  {escuro ? 'Tema claro' : 'Tema escuro'}
                </button>
                <div onClick={() => fecharMenu()}>
                  <CtaUnico local="header" curto compacto className="w-full min-h-12 justify-center" />
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
