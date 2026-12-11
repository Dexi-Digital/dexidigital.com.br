import { buildMeta } from '@/lib/seo/meta';
import CountUp from '@/components/ui/CountUp';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import HeroPagina from '@/components/secoes/HeroPagina';
import CasoEuroville, { casoEurovilleVisivel } from '@/components/secoes/CasoEuroville';
import CtaFinal from '@/components/secoes/CtaFinal';

export const metadata = buildMeta({
  title: 'Cases: venda de R$ 1 milhão em 15 dias com IA',
  description:
    'Um Audi RS Q8 de R$ 1 milhão vendido em 15 dias e 1.230 leads processados, com R$ 1,79 milhão em pipeline mapeado. Operações reais, nomes preservados.',
  path: '/cases',
});

const etiqueta =
  'px-3 py-1 text-xs font-semibold rounded-full bg-[#BBDEFB] text-[#0D47A1] dark:bg-[var(--color-primary-900)]/30 dark:text-[var(--color-primary-300)]';
const rotuloBloco = 'text-overline mb-2';

export default function CasesPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      <BreadcrumbSchema trilha={[{ nome: 'Cases', url: '/cases' }]} />

      {/* 1) Hero */}
      <HeroPagina
        comBotao={false}
        eyebrow="Resultados em operação real"
        titulo="Resultados de operações reais."
        subtitulo="Nomes preservados por confidencialidade. Os números podem ser demonstrados em uma conversa."
      />

      {/* 2) Faixa de números */}
      <section id="numeros" className="dark section py-12 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="card card-result p-6 text-center">
              <div className="text-number-lg text-result mb-2">
                <CountUp to={1} prefix="R$ " suffix=" milhão" />
              </div>
              <div className="text-body-sm font-medium text-[var(--text-primary)]">
                em um único carro, vendido em 15 dias
              </div>
            </div>
            <div className="card card-result p-6 text-center">
              <div className="text-number-lg text-result mb-2">
                <CountUp to={1230} />
              </div>
              <div className="text-body-sm font-medium text-[var(--text-primary)]">leads processados</div>
            </div>
            <div className="card card-result p-6 text-center">
              <div className="text-number-lg text-result mb-2">
                <CountUp to={1.79} decimals={2} prefix="R$ " suffix=" milhão" />
              </div>
              <div className="text-body-sm font-medium text-[var(--text-primary)]">
                em pipeline mapeado (não é receita fechada)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3) Case 1 */}
      <section id="alto-ticket" className="section-lg bg-[var(--bg-primary)]" aria-labelledby="caso-1-titulo">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <p className="mb-6">
              <span className={etiqueta}>Automotivo · alto ticket</span>
            </p>
            <h2 id="caso-1-titulo" className="text-h2 mb-4 text-balance">
              Um Audi RS Q8 de R$ 1 milhão vendido em 15 dias, conduzido por IA do primeiro contato ao
              fechamento.
            </h2>

            <div className="grid md:grid-cols-2 gap-8 mt-8">
              <div className="space-y-6">
                <div>
                  <h3 className={rotuloBloco}>O desafio</h3>
                  <p className="text-body-sm text-[var(--text-secondary)]">
                    Vender um veículo de altíssimo ticket não é responder rápido: é conduzir uma jornada longa,
                    com muitas idas e vindas, sem deixar o cliente esfriar entre uma etapa e outra.
                  </p>
                </div>
                <div>
                  <h3 className={rotuloBloco}>O que a IA fez</h3>
                  <p className="text-body-sm text-[var(--text-secondary)]">
                    Conduziu a jornada inteira: qualificou, manteve o relacionamento aquecido ao longo de toda
                    a negociação e levou o cliente do primeiro contato ao fechamento, escalando para o time
                    humano no momento certo.
                  </p>
                </div>
              </div>

              <div className="card card-result p-8 flex flex-col justify-center text-center">
                <div className="text-number-lg text-result mb-2">
                  <CountUp to={1} prefix="R$ " suffix=" milhão" />
                </div>
                <p className="text-body-sm text-[var(--text-secondary)] mb-6">em ticket, uma única venda</p>
                <div className="text-number-lg text-[var(--text-primary)] mb-2">
                  <CountUp to={15} suffix=" dias" />
                </div>
                <p className="text-body-sm text-[var(--text-secondary)]">do primeiro contato ao fechamento</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4) Case 2 */}
      <section
        id="duas-rodas"
        className="section-lg section-gradient border-y border-[var(--border-subtle)]"
        aria-labelledby="caso-2-titulo"
      >
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <p className="mb-6">
              <span className={etiqueta}>Automotivo · duas rodas premium</span>
            </p>
            <h2 id="caso-2-titulo" className="text-h2 mb-4 text-balance">
              1.230 leads processados, com R$ 1.792.818,22 em pipeline mapeado.
            </h2>

            <div className="grid md:grid-cols-2 gap-8 mt-8">
              <div className="space-y-6">
                <div>
                  <h3 className={rotuloBloco}>O desafio</h3>
                  <p className="text-body-sm text-[var(--text-secondary)]">
                    Volume alto de leads e pouca estrutura para priorizar e dar continuidade em escala. Boa
                    parte vira oportunidade perdida.
                  </p>
                </div>
                <div>
                  <h3 className={rotuloBloco}>O que a IA fez</h3>
                  <p className="text-body-sm text-[var(--text-secondary)]">
                    Processou e qualificou toda a base, priorizou quem tinha intenção real e manteve o funil
                    organizado, transformando volume disperso em pipeline mensurável.
                  </p>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="card card-result p-6 text-center">
                  <div className="text-number-lg text-result mb-1">
                    <CountUp to={1230} />
                  </div>
                  <p className="text-body-sm text-[var(--text-secondary)]">leads processados</p>
                </div>
                <div className="card card-result p-6 text-center">
                  <div className="text-number-lg text-result mb-1">R$ 1.792.818,22</div>
                  <p className="text-body-sm text-[var(--text-secondary)]">em pipeline mapeado</p>
                </div>
                <p className="text-body-sm font-medium text-[var(--text-primary)] text-center">
                  Pipeline mapeado é o valor das oportunidades identificadas. Não é receita fechada.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5) Case 3, Euroville: só aparece com a flag ligada e os textos autorizados */}
      {casoEurovilleVisivel() && (
        <section id="euroville" className="section bg-[var(--bg-primary)]">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <CasoEuroville />
            </div>
          </div>
        </section>
      )}

      {/* 6) Nota de rodapé */}
      <section className="section bg-[var(--bg-primary)]">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-body-sm text-[var(--text-secondary)]">
              Resultados de operações reais de clientes da Dexi Digital. Nomes preservados por confidencialidade.
              Os números podem ser demonstrados na conversa.
            </p>
          </div>
        </div>
      </section>

      {/* 7) CTA final */}
      <CtaFinal titulo="Descubra onde a IA vende na sua empresa." seg="geral" />
    </main>
  );
}
