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

const ETAPAS = [
  {
    titulo: 'Você conta como vende hoje',
    texto: 'Canais, equipe, sistemas em uso e onde a venda trava.',
  },
  {
    titulo: 'A gente aponta onde a IA entra',
    texto: 'E também o que não vale a pena automatizar.',
  },
  {
    titulo: 'Você decide o próximo passo',
    texto: 'Se fizer sentido, propomos uma análise mais detalhada. Se não, dizemos isso com clareza.',
  },
];

const linkTexto = 'font-medium text-[var(--text-link)] hover:underline';

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      {/* Hero sem botão: o formulário já está na tela */}
      <HeroPagina
        comBotao={false}
        eyebrow="Conversa de 30 minutos"
        titulo="Descubra onde a IA vende na sua empresa."
        subtitulo="Uma conversa de 30 minutos com a Lorrayne Paraiso, CTO da Dexi Digital. Você conta como vende hoje; a gente mostra onde a IA chega mais perto da venda, ou diz com clareza que ainda não é hora."
      />

      <section className="section bg-[var(--bg-surface)]">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
              {/* Formulário primeiro no celular */}
              <div className="min-w-0 lg:col-span-3 lg:order-2">
                <div className="card p-6 md:p-8">
                  <h2 className="text-h4 mb-6">Marque a conversa</h2>
                  <ContactForm />
                </div>
              </div>

              <div className="min-w-0 lg:col-span-2 lg:order-1">
                <h2 className="text-h3 mb-6">Como funciona a conversa</h2>
                <ol className="space-y-6">
                  {ETAPAS.map((etapa, i) => (
                    <li key={etapa.titulo} className="flex gap-4">
                      <span className="text-number text-[var(--color-primary-500)] shrink-0" aria-hidden="true">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="text-h5 mb-1">{etapa.titulo}</h3>
                        <p className="text-body-sm text-[var(--text-secondary)]">{etapa.texto}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                {/* Quem conduz */}
                <div className="mt-10 flex items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-[var(--border-subtle)]">
                    <Image
                      src={LORRAYNE.foto}
                      alt={LORRAYNE.fotoAlt}
                      fill
                      sizes="80px"
                      className="object-cover object-[50%_12%]"
                    />
                  </div>
                  <p className="text-body-sm text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)]">Lorrayne Paraiso</strong>, co-fundadora e CTO da
                    Dexi Digital. 10 anos em tecnologia.
                  </p>
                </div>

                {/* Outras formas de falar: links de texto, sem botão */}
                <ul className="mt-8 space-y-2 text-body-sm text-[var(--text-secondary)]">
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
