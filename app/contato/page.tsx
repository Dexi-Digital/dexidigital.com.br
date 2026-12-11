import Image from 'next/image';
import { buildMeta } from '@/lib/seo/meta';
import ContactForm from '@/components/ContactForm';
import HeroPagina from '@/components/secoes/HeroPagina';
import { LORRAYNE } from '@/lib/pessoas';
import { urlWhatsApp, WHATSAPP_EXIBICAO } from '@/lib/whatsapp';

export const metadata = buildMeta({
  title: 'Conversa de 30 minutos com a Lorrayne',
  description:
    'Conte como sua empresa vende. Em 30 minutos, a Lorrayne Paraiso, CTO da Dexi Digital, mostra onde a IA chega mais perto da venda ou diz se não é hora.',
  path: '/contato',
});

// Textos curtos do handoff mobile (10.5).
const ETAPAS = [
  {
    titulo: 'Você conta como vende hoje',
    texto: 'Canais, equipe, sistemas e onde a venda trava.',
  },
  {
    titulo: 'A gente aponta onde a IA entra',
    texto: 'E o que não vale automatizar.',
  },
  {
    titulo: 'Você decide o próximo passo',
    texto: 'Se fizer sentido, propomos uma análise mais detalhada. Se não, dizemos.',
  },
];

const linkTexto = 'inline-flex min-h-11 items-center font-medium text-[var(--text-link)] hover:underline';

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      {/* Hero sem botão: o formulário já está na tela */}
      <HeroPagina
        comBotao={false}
        eyebrow="Conversa de 30 minutos"
        titulo="Descubra onde a IA vende na sua empresa."
        subtitulo="Você conta como vende hoje. Em 30 minutos, a gente mostra onde a IA entra, ou diz que ainda não é hora."
      />

      {/* Topo da seção menor no celular: o primeiro campo tem de aparecer sem rolar (handoff mobile, 4.6). */}
      <section className="pt-6 pb-12 md:py-20 bg-[var(--bg-surface)]">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12">
              {/* Formulário primeiro no celular */}
              <div className="min-w-0 lg:col-span-3 lg:order-2">
                <div className="card p-5 md:p-8">
                  <h2 className="text-h4 mb-3">Marque a conversa</h2>
                  {/* Quem conduz, logo abaixo do título do cartão */}
                  <div className="mb-5 flex items-center gap-3">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[var(--border-subtle)]">
                      <Image
                        src={LORRAYNE.foto}
                        alt={LORRAYNE.fotoAlt}
                        fill
                        sizes="48px"
                        className="object-cover object-[50%_12%]"
                      />
                    </div>
                    <p className="text-body-sm text-[var(--text-secondary)]">
                      <strong className="text-[var(--text-primary)]">Lorrayne Paraiso</strong>, co-fundadora e CTO da
                      Dexi Digital. 10 anos em tecnologia.
                    </p>
                  </div>
                  <ContactForm />
                </div>
              </div>

              <div className="min-w-0 lg:col-span-2 lg:order-1">
                <h2 className="text-h3 mb-5">Como funciona a conversa</h2>
                <ol className="space-y-4">
                  {ETAPAS.map((etapa, i) => (
                    <li key={etapa.titulo} className="flex gap-4">
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-100)] text-sm font-bold text-[#0D47A1] dark:bg-[var(--color-primary-900)]/40 dark:text-[var(--color-primary-300)]"
                        aria-hidden="true"
                      >
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="text-h5 mb-0.5">{etapa.titulo}</h3>
                        <p className="text-body-sm text-[var(--text-secondary)]">{etapa.texto}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                {/* Outras formas de falar: links de texto, sem botão */}
                <ul className="mt-6 text-body-sm text-[var(--text-secondary)]">
                  <li>
                    Prefere WhatsApp?{' '}
                    <a href={urlWhatsApp('geral')} target="_blank" rel="noopener noreferrer" className={linkTexto}>
                      {WHATSAPP_EXIBICAO}
                    </a>
                  </li>
                  <li>
                    Prefere e-mail?{' '}
                    <a href="mailto:contato@dexidigital.com.br" className={linkTexto}>
                      contato@dexidigital.com.br
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
