import { buildMeta } from '@/lib/seo/meta';
import Link from 'next/link';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { getHowToSchema } from '@/lib/structured-data';
import CtaFinal from '@/components/secoes/CtaFinal';
import { ConteudosRelacionados } from '@/components/seo/ConteudosRelacionados';

const DESCRICAO =
  'As 5 etapas da Dexi Digital: decidir onde a IA vale, mapear os fluxos, adaptar, ativar com supervisão e evoluir, sempre sobre os sistemas que você já usa.';

export const metadata = {
  ...buildMeta({
    title: 'Como a Dexi Digital decide e implementa IA',
    description: DESCRICAO,
    path: '/metodologia',
  }),
  // O helper não repete a marca quando o título já a traz; o título final
  // desta página termina com a marca mesmo assim (57 caracteres).
  title: { absolute: 'Como a Dexi Digital decide e implementa IA | Dexi Digital' },
};

const LINK_TEXTO = 'inline-flex min-h-11 items-center text-sm font-semibold text-[var(--text-link)] hover:underline';

const principios = [
  {
    titulo: 'Decisão antes da ferramenta',
    texto:
      'Primeiro decidimos com você onde a IA chega mais perto da venda na sua operação. Só depois escolhemos a ferramenta, e a mesma equipe que decide implementa.',
    icone: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  },
  {
    titulo: 'Resultado em venda, não em mensagem enviada',
    texto:
      'Medimos em visita, agendamento e venda, não em mensagem enviada. Definimos com você a métrica de sucesso, com período e critério de atribuição, e acompanhamos ao longo do projeto.',
    icone: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
  },
  {
    titulo: 'Supervisão humana e registro de cada etapa',
    texto:
      'A IA executa dentro de regras definidas, e uma pessoa especializada acompanha e decide nas exceções. Segurança não é um acessório, é a base: cada etapa fica registrada, para que cada decisão da IA seja rastreável e possa ser revista.',
    icone: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
  },
];

const steps = [
  {
    number: '01',
    title: 'Decidimos onde',
    fase: 'Início',
    description: 'Mapeamos os gargalos da operação e decidimos com você onde a IA chega mais perto da venda.',
    deliverables: ['Blueprint de Processos Críticos', 'Matriz de Priorização "Quick Wins"'],
  },
  {
    number: '02',
    title: 'Mapeamos os fluxos',
    fase: 'Desenho',
    description: 'Desenhamos como a solução se conecta aos sistemas que a operação já usa. Quando o projeto pede, a Dexi Digital conecta os sistemas, com as fontes que a empresa autorizar.',
    deliverables: ['Inventário de Dados', 'Relatório de Higiene e Qualidade de Dados', 'Mapa de Arquitetura de Integração', 'Protocolo de Governança e Ética de Dados'],
  },
  {
    number: '03',
    title: 'Adaptamos à sua operação',
    fase: 'Adaptação',
    description: 'Adaptamos a tecnologia ao jeito que a sua empresa vende, em vez de pedir que a operação se adapte à ferramenta.',
    deliverables: ['Documento de Arquitetura Proprietária', 'Especificação Técnica de Integração Legada', 'Matriz de Riscos e Requisitos de Infra', 'Plano de segurança e privacidade'],
  },
  {
    number: '04',
    title: 'Ativamos com supervisão',
    fase: 'Ativação assistida',
    description: 'Ativação controlada da IA, com camadas de segurança, regras definidas e supervisão humana.',
    deliverables: ['Operação Assistida (Pilot Deployment)', 'Dashboards de Monitoramento de Performance', 'Manual de Governança "Human-in-the-loop"'],
  },
  {
    number: '05',
    title: 'Evoluímos com o resultado',
    fase: 'Contínuo',
    description: 'Acompanhamos o resultado e ajustamos. O software não é estático: ele melhora conforme a operação aprende.',
    deliverables: ['IA em produção', 'Roadmap de Evolução e Novas Funcionalidades', 'Sustentação e acompanhamento de performance'],
  },
];

export default function MetodologiaPage() {
  // Deriva do mesmo `steps` que a pagina renderiza: schema que descreve etapa
  // que nao esta visivel na pagina e violacao de diretriz, e schema mantido a
  // mao sai de sincronia na primeira vez que alguem edita o array.
  const howToSchema = getHowToSchema({
    nome: 'Como a Dexi Digital decide e implementa IA em 5 etapas',
    descricao: DESCRICAO,
    url: 'https://dexidigital.com.br/metodologia',
    etapas: steps.map((step) => ({
      nome: step.title,
      texto: `${step.description} Fase: ${step.fase}. Entregáveis: ${step.deliverables.join('; ')}.`,
    })),
  });

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <BreadcrumbSchema
        trilha={[
          { nome: 'Como trabalhamos', url: '/metodologia' },
        ]}
      />
      {/* Hero */}
      <section className="section-hero-premium py-24 md:py-32 border-b border-[var(--border-subtle)]">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-overline mb-4 animate-fade-in-up-subtle">Como trabalhamos</p>
            <h1 className="text-display-xl md:text-display-2xl text-[var(--text-primary)] mb-6 animate-fade-in-up delay-75">
              Como a gente decide onde a IA vale,{' '}
              <span className="text-display-gradient">e implementa.</span>
            </h1>
            <p className="text-lead max-w-2xl mx-auto animate-fade-in-up delay-100">
              Cinco etapas, da decisão ao resultado, sobre os sistemas que você já usa.
            </p>
          </div>
        </div>
      </section>

      {/* Três princípios */}
      <section className="section bg-[var(--bg-surface)]" aria-label="Princípios">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6">
              {principios.map((principio) => (
                <div key={principio.titulo} className="card card-feature p-8 text-center group">
                  <div className="w-14 h-14 rounded-xl bg-[var(--color-primary-100)] dark:bg-[var(--color-primary-900)]/30 flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
                    <svg className="w-7 h-7 text-[var(--color-primary-600)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={principio.icone} />
                    </svg>
                  </div>
                  <h2 className="text-h5 mb-3">{principio.titulo}</h2>
                  <p className="text-body-sm text-[var(--text-secondary)]">{principio.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="section-lg section-gradient">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="section-header">
              <h2 className="text-h2">As 5 etapas</h2>
              <p className="text-lead">Da decisão ao resultado, com entregas em cada etapa.</p>
            </div>

            <div className="space-y-3 md:space-y-6">
              {steps.map((step, index) => (
                // O id casa com o `url` de cada HowToStep no schema (#etapa-N).
                // Sem ele o schema apontaria para ancora inexistente, e de
                // quebra cada etapa fica linkavel.
                <div
                  key={step.number}
                  id={`etapa-${index + 1}`}
                  className="card card-interactive p-5 md:p-8 scroll-mt-24"
                >
                  <div className="flex flex-row gap-4 md:gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-11 h-11 md:w-16 md:h-16 bg-[var(--color-primary-800)] text-white rounded-xl md:rounded-2xl flex items-center justify-center text-base md:text-xl font-bold shadow-lg">
                        {step.number}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-2 md:mb-3">
                        <h3 className="text-h4">{step.title}</h3>
                        <span className="px-3 py-1 text-xs font-semibold bg-[var(--color-primary-800)] text-white rounded-full">{step.fase}</span>
                      </div>
                      <p className="text-body-sm text-[var(--text-secondary)]">{step.description}</p>
                      {/* Entregáveis em acordeão fechado (handoff mobile, 10.13): a
                          etapa cabe em poucas linhas e o detalhe continua no HTML. */}
                      <details className="group mt-2">
                        <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1 text-sm font-semibold text-[var(--text-link)] [&::-webkit-details-marker]:hidden">
                          Entregáveis
                          <svg className="h-4 w-4 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </summary>
                        <ul className="grid sm:grid-cols-2 gap-2 pt-1">
                          {step.deliverables.map((item) => (
                            <li key={item} className="flex items-center gap-2 text-body-sm text-[var(--text-secondary)]">
                              <svg className="w-4 h-4 text-[var(--color-success-500)] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </details>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 sm:gap-8">
              <Link href="/servicos" className={LINK_TEXTO}>
                Ver o que a Dexi Digital implementa →
              </Link>
              <Link href="/cases" className={LINK_TEXTO}>
                Ver resultados →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ConteudosRelacionados caminho="/metodologia" />

      <CtaFinal
        titulo="Descubra onde a IA vende na sua empresa."
        texto="Você conta como vende hoje. Nós apontamos onde a IA pode chegar mais perto da venda e dizemos com clareza se não fizer sentido."
        seg="geral"
      />
    </main>
  );
}
