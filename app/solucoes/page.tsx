import Link from 'next/link';
import { PaginaIndice } from '@/components/seo/PaginaIndice';
import { buildMeta } from '@/lib/seo/meta';

export const metadata = buildMeta({
  title: 'O que a Dexi Digital implementa na venda automotiva',
  description:
    'Gestão de leads, WhatsApp Business e comparativos com robô de atendimento e CRM: as frentes que a Dexi Digital avalia e implementa nas concessionárias.',
  path: '/solucoes',
  keywords: ['gestão de leads automotivo', 'IA para concessionárias', 'robô de atendimento', 'CRM automotivo', 'WhatsApp Business concessionária'],
});

const link = 'underline hover:text-[var(--color-primary-500)]';

export default function SolucoesPage() {
  return (
    <PaginaIndice
      hub="solucoes"
      overline="SOLUÇÕES"
      titulo="Soluções para a venda automotiva, depois de decidir onde a IA vale"
      intro={
        <p>
          A Dexi Digital começa pela decisão de onde a IA chega mais perto da venda na sua loja. Estas são as frentes
          que avaliamos e implementamos nas concessionárias, e como elas se comparam a um robô de atendimento e a um
          CRM. Sempre com as ferramentas que você já usa.
        </p>
      }
      rodape={
        <p>
          Veja também como a IA entra em cada{' '}
          <Link href="/setores" className={link}>
            perfil de concessionária e de grupo
          </Link>
          , os{' '}
          <Link href="/guias" className={link}>
            guias de IA para vender mais
          </Link>{' '}
          e a página{' '}
          <Link href="/automotivo" className={link}>
            para concessionárias
          </Link>
          .
        </p>
      }
    />
  );
}
