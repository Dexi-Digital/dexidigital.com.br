import Link from 'next/link';
import ClientLogos, { CLIENTES_CONFIANCA } from '@/components/ui/ClientLogos';
import GwmCidades from '@/components/ui/GwmCidades';
import LinkEvento from '@/components/ui/LinkEvento';
import HeroPagina from '@/components/secoes/HeroPagina';
import Portas from '@/components/secoes/Portas';
import ComoTrabalhamos from '@/components/secoes/ComoTrabalhamos';
import CardsProva from '@/components/secoes/CardsProva';
import CasoEuroville from '@/components/secoes/CasoEuroville';
import QuemConduz from '@/components/secoes/QuemConduz';
import FaqSecao, { type PerguntaFaq } from '@/components/secoes/FaqSecao';
import CtaFinal from '@/components/secoes/CtaFinal';
import { getHomePageSchemas, localBusinessSchema } from '@/lib/structured-data';
import { buildMeta } from '@/lib/seo/meta';

export const metadata = buildMeta({
  title: 'Dexi Digital | IA só vale se terminar em venda',
  description:
    'A Dexi Digital descobre onde a IA chega mais perto da venda na sua operação, implementa com as ferramentas que você já usa e presta contas em resultado.',
  path: '/',
  keywords: [
    'IA para vendas',
    'consultoria de IA',
    'implementação de IA',
    'IA para concessionárias',
    'IA para construtoras e incorporadoras',
    'IA para clínicas',
  ],
});

const DECISAO_PRIMEIRO = [
  'Onde a IA entra primeiro.',
  'O que fica de fora, porque não ajuda a vender.',
  'Como medir: visita, agendamento ou venda, não mensagem enviada.',
];

// Fonte única do FAQ visível e do FAQPage em JSON-LD.
const FAQ_HOME: PerguntaFaq[] = [
  {
    question: 'A Dexi Digital vende software ou consultoria?',
    answer:
      'As duas coisas, nesta ordem. Primeiro decidimos com você onde a IA vale. Depois implementamos, com o Fykos ou com software sob medida, conforme a decisão.',
  },
  {
    question: 'Preciso trocar meu CRM ou meus sistemas?',
    answer:
      'Não. Trabalhamos sobre o que você já usa, como CRM, WhatsApp, agenda e ERP. Quando o projeto pede, a Dexi Digital conecta as ferramentas.',
  },
  {
    question: 'O que acontece na conversa de 30 minutos?',
    answer:
      'Você conta como vende hoje. Nós apontamos onde a IA pode chegar mais perto da venda e dizemos com clareza se não fizer sentido. Nesta etapa, não pedimos dados confidenciais.',
  },
  {
    question: 'Funciona no meu segmento?',
    answer:
      'Já medimos resultado em concessionárias. Para construtoras e clínicas, aplicamos o mesmo método e decidimos caso a caso por onde começar. Depende de volume, dados disponíveis e viabilidade de implementação.',
  },
  {
    question: 'Quanto custa?',
    answer:
      'Cada projeto é orçado individualmente, por escopo, complexidade e prazo. Depois da conversa, se fizer sentido, apresentamos o próximo passo com valores.',
  },
];

const linkTexto = 'text-sm font-semibold text-[var(--text-link)] hover:underline';

export default function HomePage() {
  const pageSchemas = [...getHomePageSchemas(), localBusinessSchema];

  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      {pageSchemas.map((schema, index) => (
        <script
          key={`schema-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* 1) Hero: um botão só, sem ação secundária */}
      <HeroPagina
        comImagem
        eyebrow="Consultoria e implementação de IA"
        titulo={
          <>
            IA só vale se terminar em venda. <span className="block">A gente descobre onde, e implementa.</span>
          </>
        }
        subtitulo="A Dexi Digital começa pela decisão de onde a IA chega mais perto da venda na sua operação, implementa com as ferramentas que você já usa e presta contas em resultado, não em mensagem enviada."
      >
        <div className="mt-8">
          <p className="text-xs font-medium text-[var(--text-secondary)] mb-3">Já implementamos em:</p>
          <ClientLogos logos={CLIENTES_CONFIANCA} compacto className="gap-3" />
        </div>
      </HeroPagina>

      {/* 2) As três portas de entrada */}
      <Portas />

      {/* 3) Por que a decisão vem primeiro */}
      <section
        id="decisao"
        className="section bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]"
        aria-labelledby="decisao-titulo"
      >
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 id="decisao-titulo" className="text-h2 mb-5 text-balance">
              Comprar IA antes de decidir onde ela entra é o jeito mais caro de errar.
            </h2>
            <p className="text-body text-[var(--text-secondary)] mb-8">
              Quando a ferramenta vem primeiro, o risco é terminar com muita mensagem enviada e pouca venda. A
              Dexi Digital inverte a ordem: antes de implementar qualquer coisa, decidimos em que ponto da sua
              operação a IA chega mais perto da venda. O que não ajuda a vender fica de fora.
            </p>
            <ul className="grid md:grid-cols-3 gap-4 text-left">
              {DECISAO_PRIMEIRO.map((item) => (
                <li key={item} className="card p-5 text-body-sm font-medium text-[var(--text-primary)]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4) Como a gente trabalha */}
      <ComoTrabalhamos
        className="bg-[var(--bg-primary)]"
        link={{ href: '/metodologia', texto: 'Ver como trabalhamos →' }}
      />

      {/* 5) Prova */}
      <section
        id="provas"
        className="section bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]"
        aria-labelledby="provas-titulo"
      >
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="section-header text-center">
              <h2 id="provas-titulo" className="text-h2">
                Onde isso já aconteceu
              </h2>
              <p className="text-body text-[var(--text-secondary)] mt-3">
                Alguns clientes preferem não ser citados. Nesses casos, preservamos o nome.
              </p>
            </div>

            <p className="text-body-sm text-[var(--text-secondary)] text-center mb-6">
              Alguns dos grupos atendidos
            </p>
            <ClientLogos className="mb-8" />
            <GwmCidades className="mb-12" />

            <CardsProva className="mb-6" />
            <CasoEuroville className="mb-6" />

            <p className="text-body-sm text-[var(--text-secondary)] text-center max-w-2xl mx-auto mt-10">
              Resultados de operações reais de clientes da Dexi Digital. Nomes preservados. Os números podem ser
              demonstrados na conversa.
            </p>
            <p className="mt-4 text-center">
              <Link href="/cases" className={linkTexto}>
                Ver os cases →
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* 6) Quem conduz */}
      <QuemConduz />

      {/* 7) Fykos: seção curta, sem botão */}
      <section
        id="fykos"
        className="section bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]"
        aria-labelledby="fykos-titulo"
      >
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 id="fykos-titulo" className="text-h3 mb-4">
              O Fykos, produto da Dexi Digital
            </h2>
            <p className="text-body text-[var(--text-secondary)] mb-5">
              Quando a decisão aponta para isso, implementamos com o Fykos, a plataforma que a Dexi Digital
              desenvolveu. Ele identifica oportunidades nos sistemas que a empresa já usa e executa a próxima
              ação com regras definidas e supervisão humana. Não é o ponto de partida: é uma das ferramentas
              que usamos.
            </p>
            <LinkEvento href="/o-fykos" evento={{ tipo: 'fykos_click' }} className={linkTexto}>
              Conhecer o Fykos →
            </LinkEvento>
          </div>
        </div>
      </section>

      {/* 8) Perguntas frequentes */}
      <FaqSecao itens={FAQ_HOME} className="bg-[var(--bg-primary)]" />

      {/* 9) CTA final */}
      <CtaFinal
        titulo="Descubra onde a IA vende na sua empresa."
        texto="Você conta como vende hoje. Em 30 minutos, a gente mostra onde a IA entra, ou diz com clareza que ainda não é hora."
        seg="geral"
      />
    </main>
  );
}
