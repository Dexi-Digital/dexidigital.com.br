import { buildMeta } from '@/lib/seo/meta';
import Link from 'next/link';
import FAQItem from '@/components/ui/FAQItem';
import CtaFinal from '@/components/secoes/CtaFinal';
import { FAQSchema } from '@/components/seo/FAQSchema';

export const metadata = buildMeta({
  title: 'Perguntas frequentes',
  description:
    'Respostas diretas sobre como a Dexi Digital decide onde a IA vale, implementa e presta contas em resultado, e sobre a conversa de 30 minutos.',
  path: '/faq',
});

const faqCategories = [
  {
    category: 'Sobre a Dexi Digital',
    questions: [
      {
        question: 'O que é a Dexi Digital?',
        answer: 'A Dexi Digital decide com você onde a IA chega mais perto da venda na sua operação, implementa com as ferramentas que você já usa e presta contas em resultado. Somos de Uberlândia, MG. O Fykos é um produto que desenvolvemos e usamos quando faz sentido.',
      },
      {
        question: 'Qual é o diferencial da Dexi Digital em relação a outras consultorias?',
        // Pendente de confirmação da Lorrayne: a revisão por pessoa especializada
        // vem da frase antiga do site ("engenheiros sêniores revisam").
        answer: 'A decisão vem antes da ferramenta, e a mesma equipe que decide implementa. Medimos em visita, agendamento e venda, não em mensagem enviada. Usamos IA para acelerar as entregas e uma pessoa especializada revisa o resultado.',
      },
      {
        question: 'A Dexi Digital trabalha com empresas de que porte e de que segmento?',
        answer: 'Empresas que vendem produtos ou serviços de ticket alto e têm equipe comercial: concessionárias, construtoras e incorporadoras e clínicas, entre outras. A aplicação depende de volume, dados disponíveis e viabilidade de implementação, e é isso que avaliamos na conversa de 30 minutos.',
      },
    ],
  },
  {
    category: 'Como trabalhamos',
    questions: [
      {
        question: 'A Dexi Digital substitui desenvolvedores por IA?',
        answer: 'Não. IA acelera tarefas repetitivas e prototipagem, mas toda solução passa por revisão técnica humana especializada. Arquitetura, segurança, escalabilidade e manutenibilidade são validadas por engenheiros experientes. IA é ferramenta, não substituta.',
      },
      {
        question: 'Como a Dexi Digital garante segurança em soluções com IA?',
        answer: 'Com governança desde o início: regras definidas para o que a IA pode executar, controle de acesso, registro auditável das decisões de maior impacto, encaminhamento das exceções a uma pessoa e conformidade com a LGPD. IA empresarial exige controle, não caixas-pretas.',
      },
      {
        question: 'Vocês usam ChatGPT ou outras IAs públicas nos projetos?',
        answer: 'Usamos modelos de linguagem de provedores contratados. As conversas dos clientes finais não são usadas para treinar modelos de uso público, e dado sensível só vai para um provedor de IA com acordo de confidencialidade e de não uso para treinamento, como descreve a política de privacidade do Fykos.',
      },
    ],
  },
  {
    category: 'Processo e Prazos',
    questions: [
      {
        question: 'Quanto tempo leva um projeto?',
        answer: 'Depende do escopo, do volume e dos dados disponíveis. O prazo é definido depois da conversa e de uma análise mais detalhada, com entregas incrementais.',
      },
      {
        question: 'Como funciona a conversa de 30 minutos?',
        answer: 'Você conta como vende hoje. Nós apontamos onde a IA pode chegar mais perto da venda e dizemos com clareza se não fizer sentido. Não pedimos dados confidenciais nesta etapa.',
      },
      {
        question: 'Vocês trabalham com metodologia ágil?',
        // Pendente de confirmação da Lorrayne: "sprints de 2 semanas".
        answer: 'Sim. Usamos sprints de 2 semanas com entregas incrementais, revisões constantes e adaptação ao feedback. Mas não sacrificamos arquitetura e qualidade em nome da velocidade. Agilidade com engenharia sólida.',
      },
    ],
  },
  {
    category: 'Investimento e Resultados',
    questions: [
      {
        question: 'Quanto custa um projeto com a Dexi Digital?',
        answer: 'Cada projeto é orçado individualmente baseado em escopo, complexidade e prazo. Trabalhamos com modelos de preço fixo por fase ou por tempo e materiais. A conversa de 30 minutos é sem compromisso; se fizer sentido, o investimento é estimado na análise mais detalhada que propomos em seguida.',
      },
      {
        question: 'Qual resultado posso esperar?',
        answer: 'Varia por segmento, volume e dados disponíveis, por isso não publicamos um número médio. Definimos com você a métrica de sucesso, com período e critério de atribuição, e acompanhamos ao longo do projeto.',
      },
      {
        question: 'Como funciona o suporte pós-entrega?',
        answer: 'Todo projeto inclui documentação técnica e testes automatizados. Depois da entrega, oferecemos suporte contínuo, evolução de funcionalidades e monitoramento.',
      },
    ],
  },
];

// O schema FAQPage sai do mesmo array que a página renderiza: pergunta e
// resposta do schema são sempre as visíveis.
const faqsDoSchema = faqCategories.flatMap((cat) =>
  cat.questions.map((q) => ({ question: q.question, answer: q.answer })),
);

export default function FAQPage() {
  return (
    <main className="min-h-screen">
      <FAQSchema faqs={faqsDoSchema} pageName="Dexi Digital" />

      {/* Hero */}
      <section className="section-hero-premium py-24 md:py-32 border-b border-[var(--border-subtle)]">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-overline mb-4 animate-fade-in-up-subtle">Tire suas dúvidas</p>
            <h1 className="text-display-xl md:text-display-2xl text-[var(--text-primary)] mb-6 animate-fade-in-up delay-75">
              Perguntas <span className="text-display-gradient">frequentes</span>
            </h1>
            <p className="text-lead max-w-2xl mx-auto animate-fade-in-up delay-100">
              Respostas diretas sobre como a Dexi Digital decide onde a IA vale, implementa e
              presta contas em resultado.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="section-lg bg-[var(--bg-surface)]">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            {faqCategories.map((category, catIndex) => (
              <div key={catIndex} className="mb-12 animate-fade-in-up" style={{ animationDelay: `${catIndex * 100}ms` }}>
                <h2 className="text-h3 mb-6 pb-3 border-b border-[var(--border-subtle)]">{category.category}</h2>
                <div className="card p-6">
                  {category.questions.map((faq, faqIndex) => (
                    <FAQItem
                      key={faqIndex}
                      question={faq.question}
                      answer={faq.answer}
                    />
                  ))}
                </div>
              </div>
            ))}
            <p className="text-body-sm text-[var(--text-secondary)]">
              Quer ver as etapas em detalhe?{' '}
              <Link href="/metodologia" className="font-semibold text-[var(--text-link)] hover:underline">
                Como trabalhamos →
              </Link>
            </p>
          </div>
        </div>
      </section>

      <CtaFinal
        titulo="Descubra onde a IA vende na sua empresa."
        texto="Ainda tem dúvidas? Você conta como vende hoje e nós apontamos onde a IA pode chegar mais perto da venda."
        seg="geral"
      />
    </main>
  );
}
