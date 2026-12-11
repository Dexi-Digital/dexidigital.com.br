import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import AcoesFixas from '@/components/layout/AcoesFixas';
import { organizationSchema, websiteSchema } from '@/lib/structured-data';
import { ThemeProvider } from '@/components/ThemeProvider';
import dynamic from 'next/dynamic';

import AnalyticsWrapper from '@/components/analytics/AnalyticsWrapper';
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics';
import OpenAIPixel from '@/components/analytics/OpenAIPixel';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Dexi Digital | IA só vale se terminar em venda',
    template: '%s | Dexi Digital',
  },
  description:
    'A Dexi Digital descobre onde a IA chega mais perto da venda na sua operação, implementa com as ferramentas que você já usa e presta contas em resultado.',
  keywords: [
    'IA para vendas',
    'consultoria de IA',
    'implementação de IA',
    'IA para concessionárias',
    'IA para construtoras e incorporadoras',
    'IA para clínicas',
  ],
  authors: [{ name: 'Dexi Digital' }],
  creator: 'Dexi Digital',
  publisher: 'Dexi Digital',
  metadataBase: new URL('https://dexidigital.com.br'),
  // './' é resolvido contra o caminho de cada página, então toda página sem
  // canonical próprio aponta para si mesma (sem query string). Um canonical
  // fixo em '/' aqui fazia /sobre, /contato etc. se declararem duplicatas da
  // home.
  alternates: { canonical: './' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://dexidigital.com.br',
    siteName: 'Dexi Digital',
    title: 'Dexi Digital | IA só vale se terminar em venda',
    description:
      'A Dexi Digital descobre onde a IA chega mais perto da venda na sua operação, implementa com as ferramentas que você já usa e presta contas em resultado.',
    images: [
      {
        url: '/og-image-home.jpg',
        width: 1200,
        height: 630,
        alt: 'Dexi Digital',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dexi Digital | IA só vale se terminar em venda',
    description:
      'A Dexi Digital descobre onde a IA chega mais perto da venda na sua operação, implementa com as ferramentas que você já usa e presta contas em resultado.',
    images: ['/og-image-home.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

// viewport-fit=cover: no iPhone, a barra inferior do celular usa
// env(safe-area-inset-bottom) para não ficar sob a barra de gestos.
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Global schemas (Organization + Website) present on all pages
  const globalSchemas = [organizationSchema, websiteSchema];

  return (
    <html lang="pt-BR" className={inter.variable}>
      <head>
        {globalSchemas.map((schema, index) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
      </head>
      <body className="font-sans antialiased">
        <GoogleAnalytics />
        <OpenAIPixel />
        <ThemeProvider defaultTheme="system" storageKey="dexi-ui-theme">
          <AnalyticsWrapper />
          <Header />
          {children}
          <Footer />
          <AcoesFixas />
        </ThemeProvider>
      </body>
    </html>
  );
}

