import { buildMeta } from '@/lib/seo/meta';
import Link from 'next/link';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import CtaUnico, { MicrotextoCta } from '@/components/ui/CtaUnico';
import LinkEvento from '@/components/ui/LinkEvento';
import CtaFinal from '@/components/secoes/CtaFinal';

// Out/2026: o texto anterior foi escrito por IA ("perfil psicológico",
// "Neurolinguística Aplicada", "uma década de engenharia", "integramos
// nativamente", cases sem atribuição). Reescrito só com o que
// lib/regras-editoriais.ts afirma sobre o Fykos.
//
// Dez/2026 (reposicionamento): H1, título e meta falam da Dexi Digital e da
// venda, sem "Fykos". É um perfil de grupo: o CTA sai com "no meu grupo".

export const metadata = buildMeta({
  title: 'IA para grupos automotivos premium',
  description:
    'Grupos premium: a Dexi Digital decide onde a IA leva o cliente de alto ticket à venda, implementa com os sistemas do grupo e presta contas em resultado.',
  path: '/setores/automotivo-premium',
});

const LINK_TEXTO = 'text-sm font-semibold text-[var(--text-link)] hover:text-[var(--text-link-hover)] hover:underline';

const challenges = [
  {
    problem: 'O interesse esfria antes de o consultor assumir a conversa.',
    solution: 'O Fykos atende quem chega, qualifica a intenção de compra e passa ao consultor com o contexto da conversa, no momento em que ela pede uma pessoa.',
    result: 'Menos cliente de alto ticket perdido por demora.',
  },
  {
    problem: 'A base de quem já comprou ou já pediu proposta fica parada.',
    solution: 'Quando uma condição relevante muda, como um modelo que chegou ao estoque ou uma condição comercial nova, o Fykos identifica para quem isso importa e retoma a conversa dentro das regras definidas.',
    result: 'Clientes da base de volta à pauta quando há motivo concreto.',
  },
  {
    problem: 'Showroom, CRM, estoque e WhatsApp não conversam entre si.',
    solution: 'O Fykos atua sobre os sistemas que a operação já usa, sem trocar o CRM. Quando o projeto pede, a Dexi Digital conecta as fontes que a operação autoriza.',
    result: 'Os sinais que importam deixam de passar despercebidos.',
  },
  {
    problem: 'Mais volume costuma significar mais fila e mais trabalho manual.',
    solution: 'O volume passa por regras e priorização, e o time recebe primeiro as oportunidades mais próximas de virar venda.',
    result: 'Time comercial dedicado a quem está perto de decidir.',
  },
];

const fluxo = [
  { titulo: 'Detectar', texto: 'Conecta sinais de estoque, CRM e histórico de atendimento.' },
  { titulo: 'Priorizar', texto: 'Distingue as oportunidades relevantes usando contexto e critérios comerciais.' },
  { titulo: 'Executar', texto: 'Inicia abordagens, qualifica, notifica responsáveis e encaminha exceções a uma pessoa.' },
  { titulo: 'Verificar', texto: 'Acompanha resultados, falhas e motivos de escalonamento, com cada etapa registrada.' },
];

const motivos = [
  {
    titulo: 'Decisão antes da ferramenta',
    texto: 'O ponto de partida é a venda que escapa: o contato que esfriou sem resposta, a proposta sem retorno, o cliente que ninguém procurou quando o carro certo chegou. A Dexi Digital decide com o grupo qual dessas frentes chega mais perto da venda.',
  },
  {
    titulo: 'Sobre o que o grupo já usa',
    texto: 'A implementação roda sobre os sistemas que o grupo já tem. Quando o projeto pede, a Dexi Digital conecta o Fykos ao CRM, ao DMS ou ao ERP da operação.',
  },
  {
    titulo: 'Execução com regras e supervisão',
    texto: 'A IA interpreta o contexto; regras e validações controlam a execução. O que foge das regras vai para uma pessoa.',
  },
  {
    titulo: 'Trilha de cada oportunidade',
    texto: 'Cada etapa relevante fica registrada e pode ser auditada: o que foi feito, o que falhou e por que uma conversa foi para o time.',
  },
];

export default function AutomotivoPremiumPage() {
  return (
    <main className="min-h-screen">
      <BreadcrumbSchema
        trilha={[
          { nome: 'Automotivo', url: '/automotivo' },
          { nome: 'Automotivo Premium', url: '/setores/automotivo-premium' },
        ]}
      />
      {/* Hero */}
      <section className="section-hero-premium py-24 md:py-32 border-b border-[var(--border-subtle)]">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <p className="mb-6">
              <Link href="/automotivo" className={LINK_TEXTO}>
                ← Ver todas as páginas para concessionárias
              </Link>
            </p>
            <p className="text-overline mb-4 animate-fade-in-up-subtle">Para grupos automotivos premium</p>
            <h1 className="text-display-xl md:text-display-2xl text-[var(--text-primary)] mb-6 animate-fade-in-up delay-75">
              Grupos premium: IA só vale se o cliente de alto ticket chega à{' '}
              <span className="text-display-gradient">venda.</span>
            </h1>
            <p className="text-lead max-w-2xl mx-auto mb-10 animate-fade-in-up delay-100">
              A Dexi Digital trabalha com o grupo para decidir onde a IA chega mais perto da venda, do primeiro contato ao fechamento. Implementa com os sistemas que o grupo já usa e presta contas em resultado. Para operações premium, com várias unidades e alto ticket.
            </p>
            <div className="animate-fade-in-up delay-150">
              <CtaUnico local="hero" seg="automotivo" variante="grupo" />
              <MicrotextoCta className="mt-4 text-[var(--text-tertiary)]" />
            </div>
          </div>
        </div>
      </section>

      {/* Desafios e como atua */}
      <section className="section-lg bg-[var(--bg-surface)]">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="section-header">
              <h2 className="text-h2">Onde a venda escapa</h2>
              <p className="text-lead">Desafios comuns de grupos automotivos premium e como a IA atua em cada um.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {challenges.map((item, index) => (
                <div key={index} className="card card-interactive p-6">
                  <div className="mb-4">
                    <span className="px-3 py-1 text-xs font-medium bg-[var(--bg-secondary)] text-[var(--text-secondary)] rounded-full mb-3 inline-block">Desafio</span>
                    <p className="text-body-sm font-medium text-[var(--text-primary)]">{item.problem}</p>
                  </div>
                  <div className="mb-4">
                    <span className="px-3 py-1 text-xs font-semibold bg-[var(--color-primary-100)] dark:bg-[var(--color-primary-900)]/30 text-[var(--color-primary-900)] dark:text-[var(--color-primary-300)] rounded-full mb-3 inline-block">Como atua</span>
                    <p className="text-body-sm text-[var(--text-secondary)]">{item.solution}</p>
                  </div>
                  <div className="pt-4 border-t border-[var(--border-subtle)]">
                    <span className="text-h5 text-[var(--color-success-600)]">{item.result}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fluxo de trabalho */}
      <section className="section-lg section-gradient">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="section-header">
              <h2 className="text-h2">Da oportunidade identificada à ação executada</h2>
              <p className="text-lead">
                A implementação usa o Fykos, o produto que a Dexi Digital desenvolveu. Ele trabalha sobre os dados da operação, com controle em cada etapa.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {fluxo.map((etapa, i) => (
                <div key={etapa.titulo} className="card p-6">
                  <span className="text-number-lg text-display-gradient">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="text-h5 mt-3 mb-2">{etapa.titulo}</h3>
                  <p className="text-body-sm text-[var(--text-secondary)]">{etapa.texto}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center">
              <LinkEvento href="/o-fykos" evento={{ tipo: 'fykos_click' }} className={LINK_TEXTO}>
                Conhecer o Fykos →
              </LinkEvento>
            </p>
          </div>
        </div>
      </section>

      {/* Como a Dexi Digital trabalha */}
      <section className="section-lg bg-[var(--bg-surface)]">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="section-header">
              <h2 className="text-h2">Como a Dexi Digital trabalha</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {motivos.map((m) => (
                <div key={m.titulo} className="card card-feature p-6 group">
                  <h3 className="text-h5 mb-3">{m.titulo}</h3>
                  <p className="text-body-sm text-[var(--text-secondary)]">{m.texto}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center">
              <Link href="/setores" className={LINK_TEXTO}>
                Ver os outros perfis de concessionária e de grupo →
              </Link>
            </p>
          </div>
        </div>
      </section>

      <CtaFinal
        titulo="Descubra onde a IA vende no seu grupo."
        texto="Você conta como o grupo vende hoje. Nós apontamos onde a IA pode chegar mais perto da venda e dizemos com clareza se não fizer sentido."
        seg="automotivo"
        variante="grupo"
      />
    </main>
  );
}
