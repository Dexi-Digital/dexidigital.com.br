import { buildMeta } from '@/lib/seo/meta';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import HeroPagina from '@/components/secoes/HeroPagina';
import ComoTrabalhamos, { passosDoMetodo } from '@/components/secoes/ComoTrabalhamos';
import CardsProva from '@/components/secoes/CardsProva';
import FaqSecao, { type PerguntaFaq } from '@/components/secoes/FaqSecao';
import CtaFinal from '@/components/secoes/CtaFinal';

export const metadata = buildMeta({
  title: 'IA para clínicas: agenda e retorno',
  description:
    'A Dexi Digital descobre onde a IA ajuda o paciente a agendar e a voltar, implementa com a agenda e o sistema que você já usa e presta contas em resultado.',
  path: '/clinicas',
});

const FRENTES = [
  {
    titulo: 'Relacionamento contínuo, não resgate de última hora',
    texto:
      'Quem faz procedimento recorrente, como a soroterapia semanal ou a receita médica que precisa ser renovada, é acompanhado. A IA propõe a remarcação do retorno antes de a agenda abrir buraco.',
  },
  {
    titulo: 'Cuidado com dado de saúde',
    texto:
      'Cada contato segue regras definidas, fica registrado e respeita a LGPD e o cuidado com dados sensíveis de saúde.',
  },
];

const FAQ: PerguntaFaq[] = [
  {
    question: 'Como ficam os dados dos pacientes?',
    answer:
      'Cada contato respeita a LGPD e o cuidado com dados sensíveis de saúde. A Política de Privacidade explica o tratamento.',
    link: { href: '/politica-de-privacidade-fykos', texto: 'Ler a Política de Privacidade →' },
  },
];

// Clínicas ainda não têm caso publicado: a página não promete resultado no
// setor, só descreve por onde a IA costuma entrar e mostra o método.
export default function ClinicasPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      <BreadcrumbSchema trilha={[{ nome: 'Clínicas', url: '/clinicas' }]} />

      {/* 1) Hero */}
      <HeroPagina
        seg="clinicas"
        eyebrow="Para clínicas"
        titulo="Na clínica, IA só vale se terminar em paciente agendado e em paciente que volta."
        subtitulo="A Dexi Digital começa pela decisão de onde a IA chega mais perto do agendamento e do retorno na sua clínica, implementa com as ferramentas que você já usa e presta contas em resultado, não em mensagem enviada."
      />

      {/* 2) Onde a IA costuma entrar */}
      <section id="frentes" className="section bg-[var(--bg-primary)]" aria-labelledby="frentes-titulo">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="section-header text-center">
              <h2 id="frentes-titulo" className="text-h2">
                Onde a IA costuma entrar numa clínica
              </h2>
            </div>
            <ul className="grid md:grid-cols-2 gap-6">
              {FRENTES.map((frente) => (
                <li key={frente.titulo} className="card p-6 md:p-8 text-left">
                  <h3 className="text-h5 mb-2">{frente.titulo}</h3>
                  <p className="text-body-sm text-[var(--text-secondary)]">{frente.texto}</p>
                </li>
              ))}
            </ul>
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
              A IA trabalha sobre o sistema de gestão e a agenda clínica que você já usa, sem interromper o
              atendimento.
            </p>
          </div>
        </div>
      </section>

      {/* 4) Prova, com honestidade */}
      <section id="provas" className="section bg-[var(--bg-primary)]" aria-labelledby="provas-titulo">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="section-header text-center">
              <h2 id="provas-titulo" className="text-h2">
                O método já foi medido em vendas de alto ticket
              </h2>
              <p className="text-body text-[var(--text-secondary)] mt-3 max-w-2xl mx-auto">
                Ainda não publicamos um caso em clínicas. Estamos selecionando as primeiras clínicas para
                construir o primeiro caso junto.
              </p>
            </div>
            <CardsProva />
          </div>
        </div>
      </section>

      {/* 5) Como a gente trabalha */}
      <ComoTrabalhamos passos={passosDoMetodo('agendamentos e retornos')} />

      {/* 6) Pergunta frequente */}
      <FaqSecao itens={FAQ} className="bg-[var(--bg-primary)]" />

      {/* 7) CTA final */}
      <CtaFinal titulo="Descubra onde a IA ajuda na sua clínica." seg="clinicas" />
    </main>
  );
}
