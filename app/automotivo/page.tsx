import Link from 'next/link';
import { buildMeta } from '@/lib/seo/meta';
import ClientLogos from '@/components/ui/ClientLogos';
import GwmCidades from '@/components/ui/GwmCidades';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import HeroPagina from '@/components/secoes/HeroPagina';
import ComoTrabalhamos from '@/components/secoes/ComoTrabalhamos';
import CardsProva from '@/components/secoes/CardsProva';
import CasoEuroville from '@/components/secoes/CasoEuroville';
import QuemConduz from '@/components/secoes/QuemConduz';
import FaqSecao, { type PerguntaFaq } from '@/components/secoes/FaqSecao';
import CtaFinal from '@/components/secoes/CtaFinal';

export const metadata = buildMeta({
  title: 'IA para concessionárias que termina em venda',
  description:
    'A Dexi Digital descobre onde a IA leva mais clientes à sua loja e à venda, implementa com o CRM e o WhatsApp que você já usa e mede em visita e venda.',
  path: '/automotivo',
});

const FRENTES = [
  {
    titulo: 'Resposta e qualificação no WhatsApp',
    texto: 'O contato recebe resposta com contexto e chega ao vendedor qualificado, com o histórico da conversa.',
  },
  {
    titulo: 'Retomada de quem pediu proposta e sumiu',
    texto:
      'O vendedor foca em quem fecha agora. Quem ainda não está na hora de comprar segue acompanhado.',
  },
  {
    titulo: 'Convite para a loja',
    texto:
      'Campanhas para a sua base de clientes que levam o cliente de volta à loja, medidas em visita confirmada.',
  },
  {
    titulo: 'Pós-venda e revisão',
    texto: 'Lembrete de revisão, agendamento de recall e contato no momento certo depois da entrega.',
  },
];

const PASSOS = [
  {
    titulo: 'Decidimos onde',
    texto: 'Olhamos seu atendimento, seu CRM e sua loja e escolhemos a frente que chega mais perto da venda.',
  },
  {
    titulo: 'Implementamos com o que você já usa',
    texto: 'CRM, DMS, WhatsApp e estoque. Quando o projeto pede, a Dexi Digital conecta os sistemas.',
  },
  {
    titulo: 'Prestamos contas em visita e venda',
    texto: 'Você acompanha visitas confirmadas e vendas, não mensagens enviadas.',
  },
];

const FAQ: PerguntaFaq[] = [
  {
    question: 'Preciso trocar de CRM ou de DMS?',
    answer:
      'Não. Trabalhamos sobre os sistemas que a loja já usa. Quando o projeto pede, a Dexi Digital conecta CRM, DMS e estoque.',
  },
  {
    question: 'Isso é um robô de atendimento?',
    answer:
      'Não só. O robô responde quem chega. A decisão de onde a IA entra pode apontar para atendimento, retomada, campanha ou pós-venda.',
    link: { href: '/comparativo/robo-de-atendimento-vs-inteligencia-comercial', texto: 'Veja o comparativo →' },
  },
  {
    question: 'Posso ver um caso antes?',
    answer: 'Na conversa, mostramos os números dos cases, com os nomes preservados.',
  },
];

export default function AutomotivoPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      <BreadcrumbSchema trilha={[{ nome: 'Concessionárias', url: '/automotivo' }]} />

      {/* 1) Hero */}
      <HeroPagina
        seg="automotivo"
        eyebrow="Para concessionárias"
        titulo="Na concessionária, IA só vale se terminar em visita na loja e em carro vendido."
        subtitulo="A Dexi Digital começa pela decisão de onde a IA chega mais perto da venda na sua loja, implementa com as ferramentas que você já usa e presta contas em visita e venda, não em mensagem enviada."
      />

      {/* 2) Onde a IA costuma entrar */}
      <section id="frentes" className="section bg-[var(--bg-primary)]" aria-labelledby="frentes-titulo">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="section-header text-center">
              <h2 id="frentes-titulo" className="text-h2">
                Onde a IA costuma entrar numa concessionária
              </h2>
              <p className="text-body text-[var(--text-secondary)] mt-3 max-w-2xl mx-auto">
                Nem toda frente vale para toda loja. Estas são as que avaliamos na conversa; a decisão é caso a
                caso.
              </p>
            </div>
            <ul className="grid md:grid-cols-2 gap-6">
              {FRENTES.map((frente) => (
                <li key={frente.titulo} className="card p-6 md:p-8 text-left">
                  <h3 className="text-h5 mb-2">{frente.titulo}</h3>
                  <p className="text-body-sm text-[var(--text-secondary)]">{frente.texto}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-center">
              <Link href="/setores" className="text-sm font-semibold text-[var(--text-link)] hover:underline">
                Veja por perfil de loja e de grupo →
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* 3) Onde já medimos resultado */}
      <section
        id="provas"
        className="section bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]"
        aria-labelledby="provas-titulo"
      >
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="section-header text-center">
              <h2 id="provas-titulo" className="text-h2">
                Onde já medimos resultado
              </h2>
            </div>
            <p className="text-body-sm text-[var(--text-secondary)] text-center mb-6">
              Alguns dos grupos atendidos
            </p>
            <ClientLogos className="mb-8" />
            <GwmCidades className="mb-12" />
            <CardsProva />
            <CasoEuroville className="mt-6" />
          </div>
        </div>
      </section>

      {/* 4) Como a gente trabalha */}
      <ComoTrabalhamos passos={PASSOS} className="bg-[var(--bg-primary)]" />

      {/* 5) Quem conduz */}
      <QuemConduz variante="curta" className="bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]" />

      {/* 6) Perguntas frequentes */}
      <FaqSecao itens={FAQ} className="bg-[var(--bg-primary)]" />

      {/* 7) CTA final */}
      <CtaFinal titulo="Descubra onde a IA vende na sua loja." seg="automotivo" />
    </main>
  );
}
