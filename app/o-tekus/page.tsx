import Image from 'next/image';
import { buildMeta } from '@/lib/seo/meta';
import Link from 'next/link';
import CtaUnico, { MicrotextoCta } from '@/components/ui/CtaUnico';
import CtaFinal from '@/components/secoes/CtaFinal';
import { getTekusSchema } from '@/lib/structured-data';
import { LORRAYNE } from '@/lib/pessoas';

const DESCRICAO =
  'O Tekus é a plataforma da Dexi Digital em que a própria empresa cria o agente de IA do seu WhatsApp, conversando com um assistente, e só publica a versão testada e aprovada.';

const DEMONSTRACAO = 'https://demo.dexidigital.com.br';

// Links de texto com 44 px de altura de toque (handoff mobile, 4.5).
const LINK_TEXTO = 'inline-flex min-h-11 items-center text-sm font-semibold text-[var(--text-link)] hover:underline';

export const metadata = buildMeta({
  title: 'Tekus: o agente de IA do seu WhatsApp, criado numa conversa',
  description: DESCRICAO,
  path: '/o-tekus',
  keywords: [
    'Tekus',
    'agente de IA para WhatsApp',
    'criar agente de IA',
    'atendimento com IA no WhatsApp',
    'plataforma de agentes de IA',
    'IA em linguagem natural',
  ],
});

// Cada frase foi conferida no código do Tekus em 22/12/2026 (repositório tekus, main 338a530).
const ETAPAS = [
  {
    verbo: 'Descrever',
    texto:
      'Você conta o que o agente deve fazer, como explicaria a um funcionário novo. O Tekus parte de um modelo pronto e usa os dados da empresa já cadastrados.',
  },
  {
    verbo: 'Ajustar',
    texto: 'Tom de voz, regras e consultas ao sistema da empresa são pedidos em português, na conversa com o assistente.',
  },
  {
    verbo: 'Testar',
    texto: 'Na prévia, você fala com o agente como um cliente. Um roteiro de testes confere as respostas antes de cada versão.',
  },
  {
    verbo: 'Aprovar',
    texto: 'Cada mudança vira uma versão, e só a versão aprovada por um dono ou gerente vai para o WhatsApp.',
  },
];

const APLICACOES = [
  {
    titulo: 'Atendimento e vendas',
    texto: 'Responde dúvidas sobre produtos, preços, horários e formas de pagamento, a qualquer hora.',
  },
  {
    titulo: 'Agendamento',
    texto: 'Tira dúvidas, oferece horários e marca a visita, a consulta ou a avaliação.',
  },
  {
    titulo: 'Consulta ao sistema da empresa',
    texto: 'Consulta pedidos, estoque ou agenda no sistema da empresa e responde com o dado do momento.',
  },
  {
    titulo: 'Passagem para a equipe',
    texto: 'Quando o cliente pede uma pessoa ou o assunto foge do combinado, a conversa vai para a equipe.',
  },
];

const GOVERNANCA = [
  {
    titulo: 'Aprovação humana',
    texto: 'Versões só passam com aprovação. Em cada etapa da conversa, dá para exigir que uma pessoa aprove a resposta antes de ela sair.',
  },
  {
    titulo: 'Testes antes de publicar',
    texto: 'Sem roteiro de testes aprovado, não há versão nova. A empresa sabe o que o agente vai responder.',
  },
  {
    titulo: 'A IA que a empresa escolher',
    texto: 'Cada empresa liga a IA dos seus agentes com a própria chave: Claude, GPT ou outro modelo compatível.',
  },
  {
    titulo: 'Gasto de IA sob controle',
    texto: 'O uso de IA de cada agente fica registrado, com o custo, e cada empresa pode ter um teto mensal.',
  },
];

// Área técnica, para times de TI: fica abaixo da dobra.
const CAMADAS = [
  {
    n: '01',
    titulo: 'Integração com o sistema da empresa',
    corpo:
      'O agente consulta o sistema da empresa (pedidos, estoque, agenda) por API REST, durante a conversa. A equipe da Dexi Digital cadastra o endereço e a credencial do sistema; depois disso, a empresa liga a consulta pedindo ao assistente.',
  },
  {
    n: '02',
    titulo: 'Mais de um provedor de IA',
    corpo:
      'O assistente que cria os agentes usa Claude, da Anthropic. Para os agentes, a empresa conecta a IA que preferir: Anthropic, OpenAI ou qualquer serviço compatível com a API da OpenAI.',
  },
  {
    n: '03',
    titulo: 'Separação entre empresas e segredos cifrados',
    corpo:
      'Cada empresa só acessa os próprios dados, e testes automáticos tentam ler e alterar dados de outra empresa a cada mudança no código. Senhas com Argon2id; credenciais e chaves de IA cifradas com AES-256-GCM, que nunca voltam para a tela.',
  },
  {
    n: '04',
    titulo: 'Papéis, registro e auditoria',
    corpo:
      'O acesso é por papéis (dono, gerente e atendente). As alterações ficam no registro de auditoria, e cada chamada à IA fica registrada com o modelo e o custo.',
  },
];

export default function OTekusPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)] relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getTekusSchema(DESCRICAO)) }}
      />
      {/* Hero: o mesmo fundo por imagem do /o-fykos (dark/light por tema). */}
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
              O Tekus é a plataforma de agentes de IA da Dexi Digital.{' '}
              <Link href="/metodologia" className="font-semibold text-[var(--text-link)] hover:underline">
                Como trabalhamos →
              </Link>
            </p>

            <h1 className="text-display-xl md:text-display-2xl text-[var(--text-primary)] mb-6 animate-fade-in-up delay-75">
              Tekus: o agente de IA do seu WhatsApp,{' '}
              <span className="text-result">criado numa conversa.</span>
            </h1>

            <p className="hero-subtitulo text-lead text-[var(--text-secondary)] max-w-2xl mx-auto animate-fade-in-up delay-150">
              Quem conhece o negócio descreve o que o agente deve fazer. O Tekus monta o agente a
              partir de um modelo pronto, testa antes de ir ao ar e só publica a versão aprovada por
              um gestor.
            </p>

            <div className="hero-acao mt-10 flex flex-col items-center animate-fade-in-up delay-200">
              <CtaUnico local="hero" seg="geral" />
              <MicrotextoCta className="mt-4 text-[var(--text-secondary)]" />
              <a href={DEMONSTRACAO} target="_blank" rel="noopener noreferrer" className={`${LINK_TEXTO} mt-3 md:mt-6`}>
                Ver a demonstração →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Fluxo de trabalho */}
      <section id="como-funciona" className="section bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="section-header text-center">
              <p className="text-overline mb-2">COMO FUNCIONA</p>
              <h2 className="text-h2">Quatro passos, da ideia ao agente no ar</h2>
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
              <h2 className="text-h2">O que o agente faz no WhatsApp</h2>
              <p className="text-lead">
                Cada agente parte de um modelo pronto e se ajusta à operação. A consulta ao sistema
                da empresa depende de o sistema ter uma API.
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

      {/* Controle e governança */}
      <section id="governanca" className="section-lg section-gradient">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="section-header text-center">
              <p className="text-overline mb-2">CONTROLE E GOVERNANÇA</p>
              <h2 className="text-h2">A empresa cria. E continua no controle.</h2>
              <p className="text-lead">
                Criar um agente ficou simples, mas o que vai para o cliente passa por testes e por
                aprovação humana.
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

      {/* Área técnica, para times de TI */}
      <section id="arquitetura" className="section bg-[var(--bg-primary)] border-y border-[var(--border-subtle)]">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="section-header text-center">
              <p className="text-overline mb-2">PARA TIMES DE TI</p>
              <h2 className="text-h2">Integração, IA e segurança</h2>
              <p className="text-lead">Para quem avalia a implantação: como o Tekus funciona por dentro.</p>
            </div>

            {/* Acordeão, como no /o-fykos (handoff mobile, 10.13). O texto continua no HTML. */}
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
              O Tekus é construído pela engenharia da Dexi Digital, a mesma do Fykos. À frente da
              tecnologia está Lorrayne Paraiso, co-fundadora e CTO da Dexi Digital.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center items-center">
              <a href={LORRAYNE.linkedin} target="_blank" rel="noopener noreferrer" className={LINK_TEXTO}>
                Lorrayne Paraiso no LinkedIn →
              </a>
              <a href={DEMONSTRACAO} target="_blank" rel="noopener noreferrer" className={LINK_TEXTO}>
                Ver a demonstração do Tekus →
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaFinal
        titulo="Quer um agente de IA no WhatsApp da sua empresa?"
        texto="Uma conversa para entender seu atendimento, os sistemas em uso e verificar se o Tekus resolve o seu caso."
        seg="geral"
      />
    </main>
  );
}
