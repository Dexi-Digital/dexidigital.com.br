import Link from 'next/link';
import Image from 'next/image';
import LinkEvento from '@/components/ui/LinkEvento';
import { urlWhatsApp, WHATSAPP_EXIBICAO } from '@/lib/whatsapp';

const LINKEDIN_EMPRESA = 'https://linkedin.com/company/dexi-digital';

// Rodapé do reposicionamento de dez/2026. Guias, glossário e FAQ só existem
// aqui (saíram do menu), então estes links também evitam página órfã.
const colunas = [
  {
    titulo: 'Para quem',
    links: [
      { name: 'Concessionárias', href: '/automotivo' },
      { name: 'Construtoras e incorporadoras', href: '/construtoras' },
      { name: 'Clínicas', href: '/clinicas' },
    ],
  },
  {
    titulo: 'Conteúdo',
    // No celular ocupa a largura toda, com os links em duas colunas, e desce
    // para depois de "Empresa": assim nenhuma linha da grade fica com meia
    // coluna vazia (handoff mobile, 10.12: rodapé de 1,6 para 1,2 tela).
    largoNoCelular: true,
    links: [
      { name: 'Cases', href: '/cases' },
      { name: 'Blog', href: '/blog' },
      { name: 'Guias', href: '/guias' },
      { name: 'Glossário', href: '/glossario-ia-automotiva' },
      { name: 'Livro O Big Bang da IA', href: '/livros/o-big-bang-da-ia' },
      { name: 'Perguntas frequentes', href: '/faq' },
    ],
  },
  {
    titulo: 'Empresa',
    links: [
      { name: 'Sobre', href: '/sobre' },
      { name: 'Como trabalhamos', href: '/metodologia' },
      { name: 'Fykos', href: '/o-fykos', fykos: true },
      { name: 'Tekus', href: '/o-tekus' },
      { name: 'Contato', href: '/contato' },
    ],
  },
];

const legal = [
  { name: 'Política de Privacidade', href: '/politica-de-privacidade-fykos' },
  { name: 'Termos de Uso', href: '/termos-de-uso-fykos' },
];

// Links com 44 px de altura e sem espaço entre eles (handoff mobile, 4.7).
const linkRodape = 'inline-flex min-h-11 items-center text-sm text-white/70 hover:text-white transition-base';
const tituloColuna = 'text-sm font-bold text-white/90 mb-3 tracking-wider uppercase';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    // `rodape-site`: no celular ganha espaço no fim para a barra inferior (globals.css).
    <footer className="rodape-site dark bg-[#050608] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[rgba(33,150,243,0.03)] pointer-events-none" />

      <div className="container py-10 lg:py-20 relative">
        {/* Marca */}
        <div className="max-w-xl mb-8 lg:mb-12">
          <Link href="/" className="inline-flex min-h-11 items-center mb-3 lg:mb-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-400)] rounded-lg transition-base">
            <Image
              src="/images/brand/logo.svg"
              alt="Dexi Digital"
              width={120}
              height={40}
              // max-h, não h: a regra global `img { height: auto }` (globals.css) fica
              // fora de camada e vence a utilidade h-8; no celular o logo saía com 170 px.
              className="max-h-8 w-auto brightness-0 invert"
            />
          </Link>
          <p className="text-lg font-semibold text-white tracking-tight mb-2">
            Dexi Digital · IA só vale se terminar em venda.
          </p>
          {/* Fora do celular: a frase de cima já diz o que a empresa faz. */}
          <p className="hidden sm:block text-sm text-white/70 leading-relaxed">
            A Dexi Digital decide com você onde a IA chega mais perto da venda na sua operação e implementa.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6 lg:gap-12">
          {colunas.map((coluna) => (
            <div
              key={coluna.titulo}
              className={'largoNoCelular' in coluna ? 'order-1 col-span-2 lg:order-none lg:col-span-1' : undefined}
            >
              <h3 className={tituloColuna}>{coluna.titulo}</h3>
              <ul className={'largoNoCelular' in coluna ? 'grid grid-cols-2 gap-x-6 lg:block' : undefined}>
                {coluna.links.map((item) => (
                  <li key={item.href}>
                    {'fykos' in item ? (
                      <LinkEvento href={item.href} evento={{ tipo: 'fykos_click' }} className={linkRodape}>
                        {item.name}
                      </LinkEvento>
                    ) : (
                      <Link href={item.href} className={linkRodape}>
                        {item.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Largura total no celular: na coluna estreita o e-mail quebrava no meio. */}
          <div className="order-2 col-span-2 lg:order-none lg:col-span-1">
            <h3 className={tituloColuna}>Fale com a gente</h3>
            <ul>
              <li>
                <a href="mailto:contato@dexidigital.com.br" className={`${linkRodape} text-[15px] [overflow-wrap:normal] [word-break:keep-all]`}>
                  contato@dexidigital.com.br
                </a>
              </li>
              <li>
                <a href={urlWhatsApp('geral')} target="_blank" rel="noopener noreferrer" className={linkRodape}>
                  WhatsApp {WHATSAPP_EXIBICAO}
                </a>
              </li>
              <li>
                <a href={LINKEDIN_EMPRESA} target="_blank" rel="noopener noreferrer" className={linkRodape}>
                  LinkedIn da Dexi Digital
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bloco legal. O CNPJ entra aqui depois da confirmação da Lorrayne. */}
        <div className="mt-8 lg:mt-14 pt-4 lg:pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-1 md:gap-4">
          <p className="text-xs text-white/70 text-center md:text-left">
            Dexi Digital · Uberlândia, MG
            <span className="mx-2" aria-hidden="true">·</span>© {currentYear} Dexi Digital.
          </p>
          <div className="flex gap-6">
            {legal.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="inline-flex min-h-11 items-center text-xs text-white/70 hover:text-white transition-base"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
