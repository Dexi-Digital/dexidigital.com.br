import Image from 'next/image';
import Link from 'next/link';
import { buildMeta } from '@/lib/seo/meta';
import ClientLogos from '@/components/ui/ClientLogos';
import GwmCidades from '@/components/ui/GwmCidades';
import FeedbackForm from './FeedbackForm';

/**
 * Página enviada por link a quem esteve no AI Festival, em Uberlândia, evento
 * que a Dexi patrocinou (dez/2026). Fica fora do índice, do menu e do sitemap:
 * só chega nela quem recebe o link.
 *
 * Todo fato daqui já está publicado no site (/sobre, /servicos, home) ou veio
 * da Lorrayne. A seção da consultoria não traz formato, prazo nem preço porque
 * isso ainda não foi definido por escrito: entra quando ela passar.
 */
export const metadata = buildMeta({
  title: 'Para quem esteve no AI Festival em Uberlândia',
  description:
    'A Dexi Digital patrocinou o AI Festival. Conheça a empresa, a consultoria em Claude e ferramentas de IA e conte como foi o evento para você.',
  path: '/ai-festival',
  noindex: true,
});

const TRABALHO = [
  {
    titulo: 'Fykos',
    href: '/o-fykos',
    texto:
      'Nosso produto de inteligência e execução comercial. Identifica as oportunidades que merecem atenção, prioriza a próxima ação e executa com regras definidas e supervisão humana nas exceções.',
    link: 'Conhecer o Fykos',
  },
  {
    titulo: 'Software sob medida',
    href: '/servicos/software-sob-medida',
    texto:
      'Sistemas que se conectam aos processos centrais da empresa, com IA onde ela resolve um problema do negócio.',
    link: 'Ver software sob medida',
  },
  {
    titulo: 'Engenharia de dados',
    href: '/servicos/inteligencia-de-dados',
    texto: 'Organizamos os dados da operação para que a decisão saia de dado, e não de achismo.',
    link: 'Ver engenharia de dados',
  },
];

const CONSULTORIA = [
  {
    titulo: 'De perto',
    texto: 'Acompanhamento próximo, com quem constrói e opera sistemas de IA todos os dias.',
  },
  {
    titulo: 'No seu contexto',
    texto: 'O ponto de partida é o trabalho real do seu time, com as tarefas e ferramentas que ele já usa.',
  },
  {
    titulo: 'Começa com uma conversa',
    texto: 'Você conta o momento da sua empresa e a gente diz com clareza se e como pode ajudar.',
  },
];

const DEPOIS = [
  'Sua resposta vai direto para a Lorrayne.',
  'Se fizer sentido continuar a conversa, ela retorna pelo telefone ou WhatsApp que você informar.',
  'Seus dados são usados só para isso.',
];

const linkExterno = { target: '_blank', rel: 'noopener noreferrer' } as const;
const linkTexto = 'font-semibold text-[var(--text-link)] hover:text-[var(--text-link-hover)] hover:underline';

export default function AiFestivalPage() {
  return (
    <main className="min-h-screen">
      {/* Hero: continua o assunto de quem recebeu o link (o evento) e mostra a ação da página. */}
      <section className="section-hero-premium py-20 md:py-28 border-b border-[var(--border-subtle)]">
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-overline mb-4">AI Festival · Uberlândia</p>
            <h1 className="text-display-xl md:text-display-2xl text-[var(--text-primary)] mb-6 text-balance">
              Que bom que você esteve no AI&nbsp;Festival.
            </h1>
            <p className="text-lead max-w-2xl mx-auto mb-10">
              A Dexi Digital patrocinou o evento. Esta página é para quem passou por lá: quem somos, o que fazemos e
              como podemos ajudar você a usar Claude e outras ferramentas de IA no trabalho.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#feedback" className="btn btn-lg btn-money">
                Contar como foi o evento
              </a>
              <a href="#consultoria" className="btn btn-lg btn-secondary">
                Conhecer a consultoria
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* A Dexi Digital */}
      <section className="section bg-[var(--bg-surface)]" aria-labelledby="dexi">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <p className="text-overline mb-2">Quem somos</p>
            <h2 id="dexi" className="text-h2 mb-6">
              A Dexi Digital
            </h2>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-5">
              Somos uma empresa de tecnologia de Uberlândia, fundada em 2014. Desenvolvemos sistemas que transformam os
              dados da operação em prioridades e ações comerciais, para que as oportunidades que já estão na base da
              empresa virem receita e previsibilidade de venda.
            </p>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-6">
              Dessa engenharia nasceu o Fykos, nosso produto de inteligência e execução comercial, hoje em operação em
              grupos automotivos.
            </p>
            <Link href="/sobre" className={linkTexto}>
              Mais sobre a Dexi Digital →
            </Link>
          </div>
        </div>
      </section>

      {/* Lorrayne */}
      <section className="section-lg section-gradient" aria-labelledby="lorrayne">
        <div className="container">
          <div className="max-w-4xl mx-auto grid sm:grid-cols-[220px_1fr] gap-8 md:gap-12 items-center">
            <Image
              src="/images/team/lorrayne-perfil-marketing.jpg"
              width={440}
              height={550}
              sizes="220px"
              alt="Lorrayne Paraiso, co-fundadora e CTO da Dexi Digital"
              className="w-[220px] aspect-[4/5] rounded-2xl object-cover object-[50%_18%] mx-auto shadow-lg"
            />
            <div>
              <p className="text-overline mb-2">Quem está por trás</p>
              <h2 id="lorrayne" className="text-h2 mb-1">
                Lorrayne Paraiso
              </h2>
              <p className="text-[var(--text-link)] font-semibold mb-5">Co-fundadora e CTO da Dexi Digital</p>
              <p className="text-[var(--text-secondary)] leading-relaxed mb-4">
                Engenheira de software com mais de uma década em sistemas críticos. Na Dexi Digital, é a arquiteta principal do
                Fykos.
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed mb-5">
                É autora de O Big Bang da IA, livro publicado em 2026 que trata a inteligência artificial como mudança
                de infraestrutura nas empresas, e não como mágica.
              </p>
              <p className="text-sm">
                <a href="https://linkedin.com/in/lorrayneparaiso" {...linkExterno} className={linkTexto}>
                  LinkedIn
                </a>
                <span className="mx-2 text-[var(--text-tertiary)]" aria-hidden="true">
                  ·
                </span>
                <a href="https://www.amazon.com.br/dp/B0GRX7K2B8" {...linkExterno} className={linkTexto}>
                  O livro na Amazon
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Nosso trabalho */}
      <section className="section bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]" aria-labelledby="trabalho">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="section-header text-center">
              <p className="text-overline mb-2">Nosso trabalho</p>
              <h2 id="trabalho" className="text-h2">
                O que a gente constrói
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {TRABALHO.map((item) => (
                <div key={item.href} className="card p-6 md:p-8 flex flex-col">
                  <h3 className="text-h5 mb-2">{item.titulo}</h3>
                  <p className="text-body-sm text-[var(--text-secondary)] mb-4">{item.texto}</p>
                  <Link href={item.href} className={`mt-auto text-sm ${linkTexto}`}>
                    {item.link} →
                  </Link>
                </div>
              ))}
            </div>

            <p className="text-body-sm text-[var(--text-tertiary)] text-center mb-6">Alguns dos grupos atendidos</p>
            <ClientLogos />
            <GwmCidades className="mt-8" />
          </div>
        </div>
      </section>

      {/* Consultoria */}
      <section id="consultoria" className="section-lg section-glow scroll-mt-20" aria-labelledby="consultoria-titulo">
        <div className="container relative">
          <div className="max-w-5xl mx-auto">
            <div className="max-w-3xl mb-10">
              <p className="text-overline mb-2">Consultoria</p>
              <h2 id="consultoria-titulo" className="text-h2 mb-5">
                Consultoria de perto para desenvolver habilidades em Claude e ferramentas de IA
              </h2>
              <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-4">
                Sair de um evento animado com IA é uma coisa. Colocar IA no trabalho de todo dia é outra.
              </p>
              <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
                Por isso a Dexi Digital também oferece uma consultoria mais próxima: acompanhamos você e o seu time no
                desenvolvimento de habilidades em Claude e em outras ferramentas de IA, aplicadas ao trabalho real da
                empresa.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {CONSULTORIA.map((item) => (
                <div key={item.titulo} className="card p-6 md:p-8">
                  <h3 className="text-h5 mb-2">{item.titulo}</h3>
                  <p className="text-body-sm text-[var(--text-secondary)]">{item.texto}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <a href="#feedback" className="btn btn-primary">
                Quero conversar sobre a consultoria
              </a>
              <p className="text-xs text-[var(--text-tertiary)]">Claude é um produto da Anthropic.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Formulário */}
      <section
        id="feedback"
        className="section-lg bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] scroll-mt-20"
        aria-labelledby="feedback-titulo"
      >
        <div className="container">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 md:gap-14 items-start">
            <div>
              <p className="text-overline mb-2">Seu feedback</p>
              <h2 id="feedback-titulo" className="text-h2 mb-4">
                Como foi o AI Festival para você?
              </h2>
              <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-8">
                Deixe seu contato e conte o que achou do evento. Se quiser conversar sobre a consultoria, é por aqui
                também.
              </p>
              <h3 className="text-h5 mb-3">O que acontece depois</h3>
              <ul className="space-y-3">
                {DEPOIS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[var(--text-secondary)]">
                    <span
                      className="mt-2 w-2 h-2 rounded-full bg-[var(--color-primary-500)] shrink-0"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <FeedbackForm />
          </div>
        </div>
      </section>
    </main>
  );
}
