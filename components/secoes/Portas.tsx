import LinkEvento from '@/components/ui/LinkEvento';
import { hrefCta, type SegmentoCta } from '@/lib/cta';

// Textos curtos do handoff mobile (10.4): uma ideia por cartão, até 2 linhas.
const PORTAS: { segmento: SegmentoCta; nome: string; texto: string; href: string }[] = [
  {
    segmento: 'automotivo',
    nome: 'Concessionárias',
    texto: 'Do primeiro contato à visita na loja e ao carro vendido.',
    href: '/automotivo',
  },
  {
    segmento: 'construtoras',
    nome: 'Construtoras e incorporadoras',
    texto: 'Do lançamento à carteira em dia: vender e receber.',
    href: '/construtoras',
  },
  {
    segmento: 'clinicas',
    nome: 'Clínicas',
    texto: 'Da primeira conversa ao paciente que volta.',
    href: '/clinicas',
  },
];

const ROTULO_OUTRO_SEGMENTO = 'A conversa de 30 minutos serve para decidir o seu caso.';

/**
 * As três portas de entrada da home. Cada cartão inteiro é o link (alvo de
 * toque grande no celular). São links, não botões: o botão do site é um só.
 */
export default function Portas() {
  return (
    <section id="portas" className="section bg-[var(--bg-primary)]" aria-labelledby="portas-titulo">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <div className="section-header text-center">
            <h2 id="portas-titulo" className="text-h2">
              Qual é a sua operação?
            </h2>
          </div>
          <ul className="grid md:grid-cols-3 gap-3 md:gap-6">
            {PORTAS.map((porta) => (
              <li key={porta.href}>
                <LinkEvento
                  href={porta.href}
                  evento={{ tipo: 'door_click', segmento: porta.segmento }}
                  className="porta card group flex h-full min-h-[88px] items-center gap-4 p-5 md:p-8 text-left hover:border-[var(--color-primary-400)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-500)] focus-visible:ring-offset-2"
                >
                  <span className="flex-1">
                    <span className="block text-h5 text-[var(--text-primary)] mb-1">{porta.nome}</span>
                    <span className="block text-body-sm text-[var(--text-secondary)]">{porta.texto}</span>
                  </span>
                  <span
                    className="text-xl font-semibold text-[var(--text-link)] transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </LinkEvento>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-body-sm text-[var(--text-secondary)]">
            Outro segmento?{' '}
            <LinkEvento
              href={hrefCta('home_outro_segmento', 'geral')}
              evento={{ tipo: 'cta_click', local: 'home_outro_segmento', segmento: 'geral', rotulo: ROTULO_OUTRO_SEGMENTO }}
              className="inline-flex min-h-11 items-center font-semibold text-[var(--text-link)] hover:underline"
            >
              {ROTULO_OUTRO_SEGMENTO}
            </LinkEvento>
          </p>
        </div>
      </div>
    </section>
  );
}
