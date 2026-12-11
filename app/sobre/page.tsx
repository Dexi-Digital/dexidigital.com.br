import Image from 'next/image';
import { buildMeta } from '@/lib/seo/meta';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import HeroPagina from '@/components/secoes/HeroPagina';
import CtaFinal from '@/components/secoes/CtaFinal';
import { LORRAYNE } from '@/lib/pessoas';

export const metadata = buildMeta({
  title: 'Sobre a empresa e a Lorrayne Paraiso',
  description:
    'A Dexi Digital, de Uberlândia (MG), decide com você onde a IA chega mais perto da venda e implementa. Conheça a Lorrayne Paraiso, CTO, e a equipe.',
  path: '/sobre',
});

const ETIQUETAS = ['Arquitetura de software', 'Dados', 'Gestão de projetos'];

const COMO_PENSAMOS = [
  {
    titulo: 'Decisão antes da ferramenta.',
    texto: 'Primeiro entendemos onde a IA chega mais perto da venda. Só depois escolhemos o que implementar.',
  },
  {
    titulo: 'Resultado, não mensagem enviada.',
    texto: 'Medimos visita, agendamento e venda. Quando a IA não vale a pena, dizemos.',
  },
  {
    titulo: 'IA com a sua equipe no controle.',
    texto: 'Regras definidas, registro de cada etapa e uma pessoa para as exceções.',
  },
];

// O card do sócio (co-fundador e CEO) volta quando houver nome completo, foto
// e LinkedIn pessoal. O CNPJ entra em "Onde estamos" depois da confirmação da
// Lorrayne. Os dois pontos estão no handoff de dez/2026.
export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      <BreadcrumbSchema trilha={[{ nome: 'Sobre', url: '/sobre' }]} />

      {/* 1) Hero */}
      <HeroPagina
        comBotao={false}
        eyebrow="Sobre a Dexi Digital"
        titulo="Quem decide onde a IA entra na sua operação."
        subtitulo="Empresa de Uberlândia, em Minas Gerais. Decidimos com você onde a IA chega mais perto da venda e implementamos."
      />

      {/* 2) Lorrayne Paraiso */}
      <section id="lorrayne" className="section bg-[var(--bg-primary)]" aria-labelledby="lorrayne-titulo">
        <div className="container">
          <div className="max-w-5xl mx-auto grid md:grid-cols-[minmax(0,360px)_1fr] gap-10 md:gap-14 items-center">
            {/* No celular a foto tem no máximo 320 px de altura (handoff mobile, 5.4). */}
            <div className="mx-auto w-full max-w-[360px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] h-[320px] sm:h-auto sm:aspect-[4/5] relative">
              <Image
                src={LORRAYNE.foto}
                alt={LORRAYNE.fotoAlt}
                fill
                sizes="(max-width: 768px) 90vw, 360px"
                className="object-cover object-[50%_20%] sm:object-[50%_18%]"
                priority
              />
            </div>
            <div>
              <h2 id="lorrayne-titulo" className="text-h2 mb-1">
                {LORRAYNE.nome}
              </h2>
              <p className="text-body font-semibold text-[#1565C0] dark:text-[var(--color-primary-300)] mb-5">
                Co-fundadora e CTO
              </p>
              <p className="text-body text-[var(--text-secondary)] mb-3">
                Lorrayne tem 10 anos em tecnologia. É ela quem conduz a conversa inicial, decide com o dono do
                negócio onde a IA entra e responde pela implementação.
              </p>
              <p className="text-body text-[var(--text-secondary)] mb-6">
                Hoje atuamos em concessionárias, como Audi Center Uberlândia, Attra Veículos e Euroville.
              </p>
              <ul className="flex flex-wrap gap-2 mb-6">
                {ETIQUETAS.map((etiqueta) => (
                  <li
                    key={etiqueta}
                    className="px-3 py-1 text-xs font-semibold rounded-full bg-[#BBDEFB] text-[#0D47A1] dark:bg-[var(--color-primary-900)]/30 dark:text-[var(--color-primary-300)]"
                  >
                    {etiqueta}
                  </li>
                ))}
              </ul>
              <a
                href={LORRAYNE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--text-link)] hover:underline"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4) Como pensamos */}
      <section
        id="como-pensamos"
        className="section bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]"
        aria-labelledby="como-pensamos-titulo"
      >
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="section-header text-center">
              <h2 id="como-pensamos-titulo" className="text-h2">
                Como pensamos
              </h2>
            </div>
            <ul className="grid md:grid-cols-3 gap-6">
              {COMO_PENSAMOS.map((item) => (
                <li key={item.titulo} className="card p-5 md:p-8 text-left">
                  <h3 className="text-h5 mb-2">{item.titulo}</h3>
                  <p className="text-body-sm text-[var(--text-secondary)]">{item.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5) Onde estamos */}
      <section id="onde-estamos" className="section bg-[var(--bg-primary)]" aria-labelledby="onde-estamos-titulo">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 id="onde-estamos-titulo" className="text-h3 mb-3">
              Onde estamos
            </h2>
            <p className="text-body text-[var(--text-secondary)]">Dexi Digital · Uberlândia, MG</p>
          </div>
        </div>
      </section>

      {/* 6) CTA final */}
      <CtaFinal titulo="Descubra onde a IA vende na sua empresa." seg="geral" />
    </main>
  );
}
