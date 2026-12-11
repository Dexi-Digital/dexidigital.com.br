import Link from 'next/link';
import { PaginaIndice } from '@/components/seo/PaginaIndice';
import { buildMeta } from '@/lib/seo/meta';

export const metadata = buildMeta({
  title: 'Guias de IA para vender mais',
  description:
    'Guias da Dexi Digital para concessionárias: como escolher o CRM, onde a IA muda a venda e por onde começar a transformação digital, com foco em venda.',
  path: '/guias',
  keywords: ['guia concessionária', 'IA automotiva', 'CRM automotivo', 'transformação digital concessionária'],
});

const link = 'underline hover:text-[var(--color-primary-500)]';

export default function GuiasPage() {
  return (
    <PaginaIndice
      hub="guias"
      overline="GUIAS"
      titulo="Guias de IA para vender mais"
      intro={
        <p>
          Para quem decide a operação comercial de concessionárias e grupos automotivos: como escolher o CRM, onde a
          IA muda a venda e por onde começar a transformação digital. Os termos técnicos estão no{' '}
          <Link href="/glossario-ia-automotiva" className={link}>
            glossário de IA automotiva
          </Link>
          .
        </p>
      }
      rodape={
        <p>
          Veja também as{' '}
          <Link href="/solucoes" className={link}>
            soluções e comparativos
          </Link>{' '}
          e a IA{' '}
          <Link href="/setores" className={link}>
            por perfil de concessionária e de grupo
          </Link>
          .
        </p>
      }
    />
  );
}
