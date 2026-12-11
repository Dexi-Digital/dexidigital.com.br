import Image from 'next/image';
import { buildMeta } from '@/lib/seo/meta';
import Link from 'next/link';
import CtaUnico, { MicrotextoCta } from '@/components/ui/CtaUnico';
import CtaFinal from '@/components/secoes/CtaFinal';
import LinkEvento from '@/components/ui/LinkEvento';
import { getFykosSchema } from '@/lib/structured-data';
import { LORRAYNE } from '@/lib/pessoas';

const DESCRICAO =
  'O Fykos identifica oportunidades nos sistemas que a empresa já usa e executa a próxima ação comercial com regras e supervisão humana. Da Dexi Digital.';

// Links de texto com 44 px de altura de toque (handoff mobile, 4.5).
const LINK_TEXTO = 'inline-flex min-h-11 items-center text-sm font-semibold text-[var(--text-link)] hover:underline';

export const metadata = buildMeta({
  title: 'Fykos: do sinal à ação com supervisão',
  description: DESCRICAO,
  path: '/o-fykos',
  keywords: [
    'Fykos',
    'Agentic Commerce',
    'Revenue OS',
    'inteligência comercial',
    'execução comercial',
    'camada de inteligência sobre CRM',
    'priorização de oportunidades',
    'reativação de carteira',
  ],
});

// Textos de funcionalidade: proposta editorial do reposicionamento. Conferir se
// cada fluxo está em produção antes de publicar (ver plano de 2026-10-11).
const ETAPAS = [
  { verbo: 'Detectar', texto: 'Conectar sinais de estoque, CRM e histórico de atendimento.' },
  { verbo: 'Priorizar', texto: 'Distinguir oportunidades relevantes usando contexto e critérios comerciais.' },
  {
    verbo: 'Executar',
    texto:
      'Iniciar abordagens, qualificar, notificar responsáveis e encaminhar exceções ao humano quando necessário.',
  },
  { verbo: 'Verificar', texto: 'Acompanhar resultados, falhas e motivos de escalonamento com rastreabilidade.' },
];

const APLICACOES = [
  { titulo: 'Carteira e oportunidades', texto: 'Reativação contextual quando uma condição relevante muda.' },
  {
    titulo: 'Entrada de demanda',
    texto: 'Atendimento receptivo com qualificação, contexto e transição ao vendedor.',
  },
  { titulo: 'Copiloto comercial', texto: 'Apoio à decisão e à priorização pelo time comercial.' },
  {
    titulo: 'Relacionamento contínuo',
    texto: 'Ações após a primeira interação, conforme regras e consentimentos aplicáveis.',
  },
];

const GOVERNANCA = [
  { titulo: 'Conectores', texto: 'Ligam o Fykos aos sistemas existentes, sem exigir a troca do CRM.' },
  { titulo: 'Regras e validações', texto: 'Definem o que pode ser executado, por quem e em que condições.' },
  { titulo: 'Observabilidade', texto: 'Eventos, ações e falhas ficam registrados para análise e auditoria.' },
  { titulo: 'Limites e exceções', texto: 'Situações fora da regra são encaminhadas ao humano responsável.' },
];

// Área técnica, para times de TI: fica abaixo da dobra.
const CAMADAS = [
  {
    n: '01',
    titulo: 'Conectores: integra, não substitui',
    corpo:
      'Quando o projeto pede, a Dexi Digital conecta o Fykos aos sistemas que a operação já usa (CRM, estoque e demais fontes autorizadas) por API ou webhook, cada conexão com sua autenticação. Não exige troca de ferramenta nem migração de base.',
  },
  {
    n: '02',
    titulo: 'Motor de dados: a operação vira contexto',
    corpo:
      'Leads, histórico, estoque e carteira são unificados e normalizados. É essa base consolidada que dá contexto para identificar oportunidades e priorizar a próxima ação.',
  },
  {
    n: '03',
    titulo: 'Camada de inteligência: interpreta o contexto',
    corpo:
      'Modelos de linguagem leem o contexto, entendem a intenção e orientam a próxima ação. O valor não está no modelo: está na engenharia ao redor dele.',
  },
  {
    n: '04',
    titulo: 'Execução com regras: rastreável e auditável',
    corpo:
      'A jornada é modelada sobre teoria dos grafos: cada decisão segue um caminho rastreável, com registro de cada contato e sob a LGPD. Quando o caso exige, o Fykos encaminha ao humano.',
  },
];

export default function OFykosPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)] relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getFykosSchema(DESCRICAO)) }}
      />
      {/* Hero: fundo por imagem (dark/light por tema). `hero-pagina` compacta o
          topo no celular (handoff mobile, 5.6); as imagens são <img> com
          prioridade, como no hero da home. */}
      <section
        id="hero"
        className="hero-pagina relative overflow-hidden bg-[var(--bg-primary)] py-24 md:py-36 border-b border-[var(--border-subtle)]"
      >
        <Image
          src="/images/hero/home-hero-light.webp"
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="hero-img-bg hero-img-bg--light"
        />
        <Image
          src="/images/hero/home-hero-dark.webp"
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="hero-img-bg hero-img-bg--dark"
        />
        <div className="hero-img-scrim" aria-hidden="true" />
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-body-sm text-[var(--text-secondary)] mb-3 md:mb-6 animate-fade-in-up-subtle">
              O Fykos é uma das ferramentas que a Dexi Digital implementa depois de decidir onde a
              IA vale.{' '}
              <Link href="/metodologia" className="font-semibold text-[var(--text-link)] hover:underline">
                Como trabalhamos →
              </Link>
            </p>

            <h1 className="text-display-xl md:text-display-2xl text-[var(--text-primary)] mb-6 animate-fade-in-up delay-75">
              Fykos: do sinal à ação,{' '}
              <span className="text-result">com regras e supervisão humana.</span>
            </h1>

            <p className="hero-subtitulo text-lead text-[var(--text-secondary)] max-w-2xl mx-auto animate-fade-in-up delay-150">
              O Fykos é o produto que a Dexi Digital desenvolveu. Ele observa os sistemas que a
              empresa já usa, identifica o que merece atenção, orienta a próxima ação e executa
              dentro de regras definidas. Cada etapa fica registrada.
            </p>

            <div className="hero-acao mt-10 flex flex-col items-center animate-fade-in-up delay-200">
              <CtaUnico local="hero" seg="geral" />
              <MicrotextoCta className="mt-4 text-[var(--text-secondary)]" />
              <a href="#como-funciona" className={`${LINK_TEXTO} mt-3 md:mt-6`}>
                Como funciona →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Dois módulos do Fykos */}
      <section id="duas-frentes" className="section bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="section-header text-center">
              <p className="text-overline mb-2">DOIS MÓDULOS</p>
              <h2 className="text-h2">Da recomendação da IA à venda fechada</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="card p-6 md:p-8 text-left flex flex-col">
                <p className="text-overline mb-3">NOVO · FOUNDING PARTNERS</p>
                <h3 className="text-h4 mb-2">Agentic Commerce</h3>
                <p className="text-body-sm text-[var(--text-secondary)] mb-6">
                  Prepara sua operação para ser encontrada e acionada por agentes de IA. Em
                  implantação no programa Founding Partners, que começa por um diagnóstico de
                  prontidão.
                </p>
                <div className="mt-auto">
                  <LinkEvento
                    href="https://fykos.com.br/agentic-commerce/?utm_source=dexidigital&utm_medium=site&utm_content=dexi-o-fykos"
                    evento={{ tipo: 'fykos_click' }}
                    className={LINK_TEXTO}
                  >
                    Conhecer o Agentic Commerce →
                  </LinkEvento>
                </div>
              </div>

              <div className="card p-6 md:p-8 text-left flex flex-col">
                <p className="text-overline mb-3">INTELIGÊNCIA E EXECUÇÃO COMERCIAL</p>
                <h3 className="text-h4 mb-2">Revenue OS</h3>
                <p className="text-body-sm text-[var(--text-secondary)] mb-6">
                  Identifica oportunidades nos sistemas que a empresa já usa e executa a próxima ação
                  comercial dentro de regras definidas, com cada etapa registrada.
                </p>
                <div className="mt-auto">
                  <a href="#como-funciona" className={LINK_TEXTO}>
                    Como funciona →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fluxo de trabalho (Revenue OS) */}
      <section id="como-funciona" className="section bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="section-header text-center">
              <p className="text-overline mb-2">REVENUE OS · COMO FUNCIONA</p>
              <h2 className="text-h2">Quatro etapas, do sinal ao resultado</h2>
            </div>

            <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {ETAPAS.map((etapa, i) => (
                <li key={etapa.verbo} className="card p-6 text-left">
                  <span className="text-number text-[var(--color-primary-500)]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-h5 mt-3 mb-2">{etapa.verbo}</h3>
                  <p className="text-body-sm text-[var(--text-secondary)]">{etapa.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Aplicações */}
      <section id="aplicacoes" className="section bg-[var(--bg-primary)]">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="section-header text-center">
              <p className="text-overline mb-2">APLICAÇÕES</p>
              <h2 className="text-h2">Onde o Fykos se aplica</h2>
              <p className="text-lead">
                As aplicações dependem dos módulos contratados, do volume e dos dados disponíveis em
                cada operação.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {APLICACOES.map((app) => (
                <div key={app.titulo} className="card p-6 md:p-8 text-left">
                  <h3 className="text-h5 mb-2">{app.titulo}</h3>
                  <p className="text-body-sm text-[var(--text-secondary)]">{app.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Engenharia e governança */}
      <section id="governanca" className="section-lg section-gradient">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="section-header text-center">
              <p className="text-overline mb-2">ENGENHARIA E GOVERNANÇA</p>
              <h2 className="text-h2">Inteligência para interpretar. Regras para executar.</h2>
              <p className="text-lead">
                A inteligência interpreta contexto, enquanto conectores, regras e validações controlam a
                execução. Integrações, observabilidade, limites e tratamento de exceções ajudam a
                reduzir falhas.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {GOVERNANCA.map((item) => (
                <div key={item.titulo} className="card p-6 text-left border-l-4 border-l-[var(--color-primary-500)]">
                  <h3 className="text-h6 mb-2">{item.titulo}</h3>
                  <p className="text-body-sm text-[var(--text-secondary)]">{item.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Área técnica: arquitetura em camadas, para times de TI */}
      <section id="arquitetura" className="section bg-[var(--bg-primary)] border-y border-[var(--border-subtle)]">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="section-header text-center">
              <p className="text-overline mb-2">PARA TIMES DE TI</p>
              <h2 className="text-h2">Arquitetura em quatro camadas</h2>
              <p className="text-lead">
                Para quem avalia a implementação: como o Fykos se apoia no que a operação já tem.
              </p>
            </div>

            {/* Quatro linhas de acordeão (handoff mobile, 10.13): a área técnica
                ocupava quase 3 telas no celular. O texto continua no HTML. */}
            <div className="card divide-y divide-[var(--border-subtle)] px-5 md:px-8 text-left">
              {CAMADAS.map((c) => (
                <details key={c.n} name="camadas" className="group">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center gap-4 py-4 [&::-webkit-details-marker]:hidden">
                    <span className="text-h5 text-[var(--color-primary-600)] tabular-nums" aria-hidden="true">
                      {c.n}
                    </span>
                    <h3 className="text-h5 flex-1">{c.titulo}</h3>
                    <svg
                      className="h-5 w-5 shrink-0 text-[var(--color-primary-600)] transition-transform group-open:rotate-180"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <p className="text-body-sm text-[var(--text-secondary)] pb-5">{c.corpo}</p>
                </details>
              ))}
            </div>

            <div className="mt-6 md:mt-10 card p-5 md:p-8 text-left">
              <h3 className="text-h5 mb-4">Integração e infraestrutura</h3>
              <p className="text-body-sm text-[var(--text-secondary)] mb-4">
                Não há catálogo de integrações prontas: cada conexão é construída para o cliente que
                precisa dela, por API ou webhook, com sua própria autenticação. Infraestrutura isolada
                por cliente (single-tenant), com criptografia; como é cloud-agnostic, o Fykos roda na
                nuvem homologada pela operação.
              </p>
              <LinkEvento
                href="https://fykos.com.br/#nos"
                evento={{ tipo: 'fykos_click' }}
                className={LINK_TEXTO}
              >
                Ver os componentes do Fykos (os sete nós) →
              </LinkEvento>
            </div>
          </div>
        </div>
      </section>

      {/* Engenharia por trás */}
      <section id="engenharia" className="section bg-[var(--bg-primary)]">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-overline mb-2">A ENGENHARIA POR TRÁS</p>
            <h2 className="text-h2 mb-4">Feito por quem constrói software crítico</h2>
            <p className="text-body text-[var(--text-secondary)] mb-6">
              O Fykos é construído pela engenharia da Dexi Digital. À frente da tecnologia está
              Lorrayne Paraiso, co-fundadora e CTO da Dexi Digital.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center items-center">
              <a
                href={LORRAYNE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_TEXTO}
              >
                Lorrayne Paraiso no LinkedIn →
              </a>
              <LinkEvento href="https://fykos.com.br" evento={{ tipo: 'fykos_click' }} className={LINK_TEXTO}>
                Visitar fykos.com.br →
              </LinkEvento>
            </div>
          </div>
        </div>
      </section>

      <CtaFinal
        titulo="Descubra onde a IA vende na sua empresa."
        texto="Uma conversa para entender sua operação, os sistemas em uso e os dados disponíveis, e verificar se existe uma aplicação concreta."
        seg="geral"
      />
    </main>
  );
}
