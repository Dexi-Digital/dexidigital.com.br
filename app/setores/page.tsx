import Link from 'next/link';
import { PaginaIndice } from '@/components/seo/PaginaIndice';
import { buildMeta } from '@/lib/seo/meta';

export const metadata = buildMeta({
  title: 'IA por perfil de concessionária e de grupo',
  description:
    'Como a Dexi Digital decide onde a IA chega mais perto da venda em cada perfil de concessionária e de grupo automotivo, e implementa com a sua loja.',
  path: '/setores',
  keywords: ['IA para concessionárias', 'grupos automotivos', 'IA para grupos automotivos', 'perfil de concessionária'],
});

const link = 'underline hover:text-[var(--color-primary-500)]';

export default function SetoresPage() {
  return (
    <PaginaIndice
      hub="setores"
      overline="POR PERFIL DE LOJA E DE GRUPO"
      titulo="IA para concessionárias, por perfil de marca e de grupo"
      ctaNoTopo
      intro={
        <p>
          O que leva o cliente até a venda muda conforme a marca e o porte do grupo. Veja como a Dexi Digital decide
          onde a IA chega mais perto da venda em cada perfil de concessionária e de grupo. A visão geral está na
          página{' '}
          <Link href="/automotivo" className={link}>
            para concessionárias
          </Link>
          .
        </p>
      }
      rodape={
        <>
          <p>
            Para grupos que vendem só marcas premium, veja também{' '}
            <Link href="/setores/automotivo-premium" className={link}>
              IA para grupos automotivos premium
            </Link>
            . Veja também as{' '}
            <Link href="/solucoes" className={link}>
              soluções e comparativos
            </Link>{' '}
            e os{' '}
            <Link href="/guias" className={link}>
              guias de IA para vender mais
            </Link>
            .
          </p>
          <p className="mt-4">
            Além do automotivo, a Dexi Digital atende{' '}
            <Link href="/construtoras" className={link}>
              construtoras e incorporadoras
            </Link>{' '}
            e{' '}
            <Link href="/clinicas" className={link}>
              clínicas
            </Link>
            .
          </p>
        </>
      }
    />
  );
}
