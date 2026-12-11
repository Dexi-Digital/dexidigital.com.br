import { buildMeta } from '@/lib/seo/meta';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import HeroPagina from '@/components/secoes/HeroPagina';
import ComoTrabalhamos, { passosDoMetodo } from '@/components/secoes/ComoTrabalhamos';
import CardsProva from '@/components/secoes/CardsProva';
import FaqSecao, { type PerguntaFaq } from '@/components/secoes/FaqSecao';
import CtaFinal from '@/components/secoes/CtaFinal';

export const metadata = buildMeta({
  title: 'IA para construtoras e incorporadoras',
  description:
    'A Dexi Digital descobre onde a IA ajuda a vender e a receber na sua incorporadora, do lançamento à carteira em dia, e implementa com seus sistemas.',
  path: '/construtoras',
});

const FRENTES = [
  {
    momento: 'Antes do lançamento',
    titulo: 'Interessado que chega pronto',
    texto:
      'O lead que aparece no dia do lançamento não pode chegar frio. A IA mantém contato com cada interessado desde o pré-lançamento e entrega ao plantão alguém pronto para a proposta.',
  },
  {
    momento: 'Depois da venda',
    titulo: 'Carteira em dia',
    texto:
      'Na venda com recursos próprios, a receita se realiza na carteira. A IA faz a cobrança periódica com o boleto que o seu sistema já emite e encaminha ao seu time quem pede para renegociar.',
  },
];

const FAQ: PerguntaFaq[] = [
  {
    question: 'Preciso trocar de ERP ou de CRM?',
    answer: 'Não. A Dexi Digital conecta o que você já usa.',
  },
  {
    question: 'A IA cobra o comprador sozinha?',
    answer:
      'A cobrança segue a régua que a sua operação aprovar. Quem pede para renegociar vai direto para o seu time, com o histórico da conversa.',
  },
];

// O caso em incorporadora (logo e a frase sobre a cobrança de carteira em
// operação) fica fora da página até a Lorrayne confirmar: handoff de dez/2026.
export default function ConstrutorasPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      <BreadcrumbSchema trilha={[{ nome: 'Construtoras e incorporadoras', url: '/construtoras' }]} />

      {/* 1) Hero */}
      <HeroPagina
        seg="construtoras"
        eyebrow="Para construtoras e incorporadoras"
        titulo="Na incorporadora, IA só vale se terminar em venda e em carteira em dia."
        subtitulo="A Dexi Digital começa pela decisão de onde a IA chega mais perto da venda na sua incorporadora, implementa com as ferramentas que você já usa e presta contas em resultado, não em mensagem enviada."
      />

      {/* 2) Duas frentes */}
      <section id="frentes" className="section bg-[var(--bg-primary)]" aria-labelledby="frentes-titulo">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="section-header text-center">
              <h2 id="frentes-titulo" className="text-h2">
                Duas frentes que avaliamos na conversa
              </h2>
            </div>
            <ul className="grid md:grid-cols-2 gap-6">
              {FRENTES.map((frente) => (
                <li key={frente.titulo} className="card p-6 md:p-8 text-left">
                  <p className="text-overline mb-3">{frente.momento}</p>
                  <h3 className="text-h5 mb-2">{frente.titulo}</h3>
                  <p className="text-body-sm text-[var(--text-secondary)]">{frente.texto}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-center text-body-sm text-[var(--text-secondary)]">
              A decisão de por qual das duas começar é caso a caso.
            </p>
          </div>
        </div>
      </section>

      {/* 3) Roda sobre o que você já usa */}
      <section
        id="sistemas"
        className="section bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]"
        aria-labelledby="sistemas-titulo"
      >
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 id="sistemas-titulo" className="text-h2 mb-5">
              Roda sobre o que você já usa
            </h2>
            <p className="text-body text-[var(--text-secondary)]">
              A IA trabalha sobre o CRM de vendas e o ERP ou sistema financeiro da sua incorporadora. O boleto
              continua saindo do seu sistema. Cada contato fica registrado e segue as regras da LGPD.
            </p>
          </div>
        </div>
      </section>

      {/* 4) Prova */}
      <section id="provas" className="section bg-[var(--bg-primary)]" aria-labelledby="provas-titulo">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="section-header text-center">
              <h2 id="provas-titulo" className="text-h2">
                O método já foi medido em vendas de alto ticket
              </h2>
              <p className="text-body text-[var(--text-secondary)] mt-3">
                O mesmo método de decidir primeiro e medir em resultado.
              </p>
            </div>
            <CardsProva />
          </div>
        </div>
      </section>

      {/* 5) Como a gente trabalha */}
      <ComoTrabalhamos passos={passosDoMetodo('vendas, carteira em dia e renegociações encaminhadas')} />

      {/* 6) Perguntas frequentes */}
      <FaqSecao itens={FAQ} className="bg-[var(--bg-primary)]" />

      {/* 7) CTA final */}
      <CtaFinal titulo="Descubra onde a IA vende e recebe na sua incorporadora." seg="construtoras" />
    </main>
  );
}
