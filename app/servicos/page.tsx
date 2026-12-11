import { buildMeta } from '@/lib/seo/meta';
import Link from 'next/link';
import CtaFinal from '@/components/secoes/CtaFinal';
import LinkEvento from '@/components/ui/LinkEvento';

export const metadata = {
  ...buildMeta({
    title: 'O que a Dexi Digital implementa',
    description:
      'Depois de decidir onde a IA vale, a Dexi Digital implementa com o Fykos, com software sob medida ou organizando os dados da sua operação.',
    path: '/servicos',
  }),
  // O helper não repete a marca quando o título já a traz; o título final
  // desta página termina com a marca mesmo assim (46 caracteres).
  title: { absolute: 'O que a Dexi Digital implementa | Dexi Digital' },
};

const LINK_TEXTO =
  'inline-flex min-h-11 items-center text-sm font-semibold text-[var(--text-link)] hover:text-[var(--text-link-hover)] transition-base';

export default function ServicesPage() {
  const services = [
    {
      title: 'Fykos',
      href: '/o-fykos',
      linkTexto: 'Conhecer o Fykos →',
      fykos: true,
      description:
        'O Fykos é o produto que a Dexi Digital desenvolveu. Ele identifica o que merece atenção, prioriza a próxima ação e executa com regras definidas, em jornadas consultivas e operações multiunidade.',
      benefits: [
        'Prioriza oportunidades com contexto e critérios comerciais',
        'Atendimento com qualificação e passagem ao vendedor com o histórico',
        'Retoma a carteira quando uma condição relevante muda',
        'Regras, supervisão humana nas exceções e trilha auditável',
      ],
    },
    {
      title: 'Software sob medida com IA',
      href: '/servicos/software-sob-medida',
      linkTexto: 'Saiba mais sobre software sob medida com IA →',
      fykos: false,
      description:
        'Engenharia para criar sistemas sob medida que se conectam aos sistemas e processos centrais da empresa, com IA onde ela resolve um problema do negócio.',
      benefits: [
        'Arquitetura pensada para crescer com a operação',
        'Testes automatizados e CI/CD',
        'Integração com CRM, ERP e sistemas existentes, quando o projeto pede',
        'Suporte e evolução contínua',
      ],
    },
    {
      title: 'Dados organizados para decidir',
      href: '/servicos/inteligencia-de-dados',
      linkTexto: 'Saiba mais sobre dados organizados para decidir →',
      fykos: false,
      description:
        'Organizamos os dados da operação para que a decisão comercial saia de dado, não de achismo. É a base que dá contexto ao Fykos para priorizar e agir.',
      benefits: [
        'Pipelines de dados automatizados',
        'Painéis de acompanhamento para a gestão',
        'Modelagem e organização dos dados da operação',
        'Governança de dados e LGPD',
      ],
    },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="section-hero-premium py-24 md:py-32 border-b border-[var(--border-subtle)]">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-overline mb-4 animate-fade-in-up-subtle">Implementação</p>
            <h1 className="text-display-xl md:text-display-2xl text-[var(--text-primary)] mb-6 animate-fade-in-up delay-75">
              O que a Dexi Digital implementa,{' '}
              <span className="text-display-gradient">depois de decidir onde a IA vale.</span>
            </h1>
            <p className="text-lead max-w-2xl mx-auto animate-fade-in-up delay-100">
              A decisão vem primeiro. Em seguida, escolhemos entre estas frentes a que chega mais
              perto da venda na sua operação.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-lg bg-[var(--bg-surface)]">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="space-y-8">
              {services.map((service, index) => (
                <div key={service.href} className="card card-interactive p-8 md:p-10">
                  <div className="flex flex-col lg:flex-row gap-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-5">
                        <span className="text-number-lg text-display-gradient">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <h2 className="text-h3">
                          {service.title}
                        </h2>
                      </div>
                      <p className="text-lg text-[var(--text-secondary)] mb-6 leading-relaxed">
                        {service.description}
                      </p>
                      <ul className="space-y-3 mb-8">
                        {service.benefits.map((benefit) => (
                          <li key={benefit} className="flex items-start gap-3 text-body-sm text-[var(--text-secondary)]">
                            <svg className="w-5 h-5 text-[var(--color-primary-500)] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                      {service.fykos ? (
                        <LinkEvento href={service.href} evento={{ tipo: 'fykos_click' }} className={LINK_TEXTO}>
                          {service.linkTexto}
                        </LinkEvento>
                      ) : (
                        <Link href={service.href} className={LINK_TEXTO}>
                          {service.linkTexto}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaFinal
        titulo="Descubra onde a IA vende na sua empresa."
        texto="Você conta como vende hoje. Nós apontamos onde a IA pode chegar mais perto da venda e dizemos com clareza se não fizer sentido."
        seg="geral"
      />
    </main>
  );
}
