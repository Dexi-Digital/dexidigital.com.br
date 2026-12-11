import { buildMeta } from '@/lib/seo/meta';
import Link from 'next/link';
import CtaFinal from '@/components/secoes/CtaFinal';

export const metadata = buildMeta({
  title: 'Dados organizados para decidir',
  description:
    'A Dexi Digital organiza os dados da sua operação para a decisão sair do dado, com pipelines, painéis e governança, em conformidade com a LGPD.',
  path: '/servicos/inteligencia-de-dados',
});

export default function DataIntelligencePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="section-hero-premium py-24 md:py-32 border-b border-[var(--border-subtle)]">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/servicos"
              className="inline-flex items-center text-[var(--text-link)] font-semibold mb-6 hover:text-[var(--text-link-hover)] transition-base"
            >
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              O que a Dexi Digital implementa
            </Link>
            <p className="text-overline mb-4 animate-fade-in-up-subtle">Serviço</p>
            <h1 className="text-display-xl md:text-display-2xl text-[var(--text-primary)] mb-6 animate-fade-in-up delay-75">
              Dados organizados <span className="text-display-gradient">para decidir</span>
            </h1>
            <p className="text-lead max-w-2xl animate-fade-in-up delay-100">
              Organizamos os dados da sua operação para a decisão sair do dado, não do achismo.
            </p>
          </div>
        </div>
      </section>

      {/* What We Deliver */}
      <section className="section bg-[var(--bg-surface)]">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="section-header text-left">
              <h2 className="text-h2">O que entregamos</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                'Pipelines de dados automatizados',
                'Modelagem e organização dos dados da operação',
                'Data warehouse na nuvem',
                'Painéis de acompanhamento para a gestão',
                'Análise exploratória de dados',
                'Governança de dados e LGPD',
                'Integração com os sistemas existentes, quando o projeto pede',
                'Base de contexto para o Fykos priorizar e agir',
              ].map((item) => (
                <div key={item} className="card p-4 flex items-start gap-3">
                  <svg className="w-5 h-5 text-[var(--color-primary-500)] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-body-sm text-[var(--text-secondary)]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="section-lg section-gradient">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="section-header text-left">
              <h2 className="text-h2">Onde se aplica</h2>
            </div>
            <div className="space-y-4">
              <div className="card card-interactive p-6">
                <h3 className="text-h5 mb-3">Grupos Automotivos</h3>
                <p className="text-body-sm text-[var(--text-secondary)]">
                  Juntar dados de atendimento, estoque e carteira para enxergar onde a
                  receita escapa e qual oportunidade merece atenção agora.
                </p>
              </div>
              <div className="card card-interactive p-6">
                <h3 className="text-h5 mb-3">Construtoras e Incorporadoras</h3>
                <p className="text-body-sm text-[var(--text-secondary)]">
                  Organizar a carteira de compradores de quem financia com recursos
                  próprios, para dar previsibilidade ao recebimento.
                </p>
              </div>
              <div className="card card-interactive p-6">
                <h3 className="text-h5 mb-3">Clínicas de Procedimentos</h3>
                <p className="text-body-sm text-[var(--text-secondary)]">
                  Entender a margem de cada procedimento e quem deixou de voltar,
                  para orientar a decisão comercial.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaFinal
        titulo="Descubra onde a IA vende na sua empresa."
        texto="Você conta como vende hoje e quais dados já tem. Nós apontamos onde a IA pode chegar mais perto da venda e dizemos com clareza se não fizer sentido."
        seg="geral"
      />
    </main>
  );
}
