'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useTheme } from '@/components/ThemeProvider';
import CtaUnico from '@/components/ui/CtaUnico';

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

const linkMobile =
  'block px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--color-primary-600)] hover:bg-[var(--overlay-subtle)] rounded-lg transition-base';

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

  return (
    <header className="bg-[var(--bg-glass)] dark:bg-[var(--bg-glass)] backdrop-blur-xl border-b border-[var(--border-subtle)] dark:border-[var(--border-subtle)] sticky top-0 z-50 transition-base">
      <nav className="container mx-auto px-4 py-3" aria-label="Principal">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-500)] rounded-lg transition-base">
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

          {/* Botão do menu no celular */}
          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-1.5 p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-base rounded-lg hover:bg-[var(--overlay-subtle)]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="menu-celular"
            >
              <span className="sr-only">{mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}</span>
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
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
          <div id="menu-celular" className="lg:hidden mt-4 pb-4 border-t border-[var(--border-subtle)] pt-4 animate-fade-in-down">
            <div className="space-y-1">
              {navigation.map((item) => (
                <Link key={item.href} href={item.href} className={linkMobile} onClick={() => setMobileMenuOpen(false)}>
                  {item.name}
                </Link>
              ))}

              <div className="pt-4 px-2 space-y-3">
                <button
                  type="button"
                  onClick={() => setTheme(escuro ? 'light' : 'dark')}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--overlay-subtle)] rounded-lg transition-base"
                  aria-label={rotuloTema}
                >
                  <IconeTema escuro={escuro} />
                  {escuro ? 'Tema claro' : 'Tema escuro'}
                </button>
                <div onClick={() => setMobileMenuOpen(false)}>
                  <CtaUnico local="header" curto compacto className="w-full justify-center" />
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
