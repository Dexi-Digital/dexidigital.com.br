import LinkEvento from '@/components/ui/LinkEvento';
import type { SegmentoCta } from '@/lib/cta';

const PORTAS: { segmento: SegmentoCta; nome: string; texto: string; link: string; href: string }[] = [
  {
    segmento: 'automotivo',
    nome: 'Concessionárias',
    texto: 'Do primeiro contato à visita na loja e à venda. Descobrimos onde a IA aproxima o cliente do carro.',
    link: 'Ver para concessionárias →',
    href: '/automotivo',
  },
  {
    segmento: 'construtoras',
    nome: 'Construtoras e incorporadoras',
    texto: 'Do lançamento à carteira em dia. Descobrimos onde a IA ajuda a vender e a receber.',
    link: 'Ver para construtoras →',
    href: '/construtoras',
  },
  {
    segmento: 'clinicas',
    nome: 'Clínicas',
    texto:
      'Da primeira conversa ao retorno do paciente. Descobrimos onde a IA ajuda o paciente a agendar e a voltar.',
    link: 'Ver para clínicas →',
    href: '/clinicas',
  },
];

/** As três portas de entrada da home. São links de texto: o botão do site é um só. */
export default function Portas() {
  return (
    <section id="portas" className="section bg-[var(--bg-primary)]" aria-labelledby="portas-titulo">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <div className="section-header text-center">
            <h2 id="portas-titulo" className="text-h2">
              Por onde começamos
            </h2>
            <p className="text-body text-[var(--text-secondary)] mt-3">
              A decisão de onde a IA vale começa pelo seu tipo de operação.
            </p>
          </div>
          <ul className="grid md:grid-cols-3 gap-6">
            {PORTAS.map((porta) => (
              <li key={porta.href} className="card p-6 md:p-8 text-left flex flex-col">
                <h3 className="text-h5 mb-2">{porta.nome}</h3>
                <p className="text-body-sm text-[var(--text-secondary)] mb-5">{porta.texto}</p>
                <LinkEvento
                  href={porta.href}
                  evento={{ tipo: 'door_click', segmento: porta.segmento }}
                  className="mt-auto text-sm font-semibold text-[var(--text-link)] hover:underline"
                >
                  {porta.link}
                </LinkEvento>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-body-sm text-[var(--text-secondary)]">
            Atua em outro segmento? A mesma conversa de 30 minutos serve para decidir o seu caso.
          </p>
        </div>
      </div>
    </section>
  );
}
