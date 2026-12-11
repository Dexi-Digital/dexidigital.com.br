import React from 'react';

/**
 * `src` é o logo do próprio grupo ou da concessionária, nunca o da montadora
 * sozinho: só com as argolas da Audi, por exemplo, o visitante lê a montadora
 * como cliente. Por isso o Audi Center Uberlândia usa as argolas com o nome da
 * concessionária em texto (`legenda`). Marca de cliente só com autorização
 * dele (spec de reposicionamento, out/2026).
 *
 * Handoff mobile (11/12/2026): nenhum texto dentro de logo abaixo de 10 px. As
 * linhas pequenas ("Brasil Dealer Group", "Uberlândia | Juiz de Fora",
 * "Veículos") foram cortadas dos arquivos .webp; o nome completo fica no `alt`.
 */
export type ClientLogo = {
  name: string;
  src?: string;
  /** Arquivo feito para fundo escuro (texto branco no próprio logo). */
  fundoEscuro?: boolean;
  /** Nome em texto mostrado junto ao logo, quando o arquivo é só o símbolo. */
  legenda?: string;
  /** Logo horizontal longo: no celular ocupa a linha inteira da grade, senão o texto dele fica com menos de 10 px. */
  largo?: boolean;
};

const AUDI_CENTER: ClientLogo = {
  name: 'Audi Center Uberlândia',
  src: '/images/clients/audi-argolas.webp',
  legenda: 'Audi Center Uberlândia',
};

/** Clientes automotivos (home + /automotivo) */
export const AUTOMOTIVE_CLIENTS: ClientLogo[] = [
  { name: 'Grupo Trivel', src: '/images/clients/trivel.webp' },
  AUDI_CENTER,
  // BDG (Brasil Dealer Group) é o grupo dono da Euroville. Logo de texto branco.
  { name: 'BDG Brasil Dealer Group', src: '/images/clients/bdg.webp', fundoEscuro: true },
  // "Euroville" é texto branco no arquivo.
  { name: 'Euroville Royal Enfield', src: '/images/clients/euroville-royal-enfield.webp', fundoEscuro: true },
  { name: 'Euroville GWM', src: '/images/clients/euroville-gwm.webp', largo: true },
  // Entrou em dez/2026 por decisão da Lorrayne, com o atendimento ainda por começar.
  { name: 'Euroville Zeekr', src: '/images/clients/euroville-zeekr.webp', largo: true },
  { name: 'Attra Veículos', src: '/images/clients/attra.webp', largo: true },
  // Vamaq Motors saiu da faixa em dez/2026: o handoff do reposicionamento pede
  // a confirmação da Lorrayne antes de publicar. Para voltar, descomente.
  // { name: 'Vamaq Motors', src: '/images/clients/vamaq.svg' },
];

/**
 * Faixa de confiança do hero ("Já implementamos em:"): os três clientes que o
 * handoff de dez/2026 lista como implementação feita. "Euroville" usa o logo
 * da Euroville GWM, que é o que existe do grupo.
 */
export const CLIENTES_CONFIANCA: ClientLogo[] = [
  AUDI_CENTER,
  { name: 'Attra Veículos', src: '/images/clients/attra.webp' },
  { name: 'Euroville', src: '/images/clients/euroville-gwm.webp' },
];

/** Clientes de construtoras/incorporadoras (/construtoras); na página, sempre "alguns dos clientes" */
export const CONSTRUCTION_CLIENTS: ClientLogo[] = [
  { name: 'TGV Empreendimentos', src: '/images/clients/tgv.png' },
];

const imagem =
  'w-auto max-w-full object-contain grayscale opacity-80 transition duration-300 hover:grayscale-0 hover:opacity-100';
const legendaTexto =
  'text-xs font-semibold leading-tight tracking-tight text-[var(--color-gray-700)] text-center';

function Logo({
  logo,
  altura,
  lado = false,
}: {
  logo: ClientLogo;
  altura: string;
  lado?: boolean;
}) {
  if (!logo.src) {
    return <span className={`max-w-[7rem] ${legendaTexto} text-sm`}>{logo.name}</span>;
  }
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={logo.src} alt={logo.legenda ? '' : logo.name} loading="lazy" className={`${altura} ${imagem}`} />
  );
  if (!logo.legenda) return img;
  // Símbolo + nome em texto: o nome é o que identifica o cliente.
  return (
    <span className={`flex items-center justify-center ${lado ? 'flex-row gap-2' : 'flex-col gap-1.5'}`}>
      {img}
      <span className={legendaTexto}>{logo.legenda}</span>
    </span>
  );
}

/**
 * ClientLogos: logos de clientes em cartões claros (vários logos são escuros),
 * em escala de cinza suave que colore no hover. Sem next/image: arquivos
 * pequenos (até 15 KB) e formatos mistos.
 *
 * `compacto` é a faixa do hero. No celular ela vira uma linha de nomes em
 * texto: três logos lado a lado em 360 px ficam com o nome ilegível, e o
 * handoff mobile pede o nome em texto quando o logo não cabe legível. Os
 * logos escondidos no celular têm `loading="lazy"` e não são baixados lá.
 */
export default function ClientLogos({
  logos = AUTOMOTIVE_CLIENTS,
  className = '',
  align = 'center',
  compacto = false,
}: {
  logos?: ClientLogo[];
  className?: string;
  align?: 'center' | 'start';
  /** Faixa de confiança do hero. */
  compacto?: boolean;
}) {
  const justify = align === 'start' ? 'md:justify-start justify-center' : 'justify-center';
  const cartao = (logo: ClientLogo) =>
    `flex items-center justify-center rounded-xl border border-[var(--border-subtle)] shadow-sm ${
      logo.fundoEscuro ? 'bg-[#111117]' : 'bg-white'
    }`;

  if (compacto) {
    return (
      <div className={className}>
        <p className="sm:hidden text-sm font-semibold text-[var(--text-primary)] text-balance">
          {logos.map((logo, i) => (
            <React.Fragment key={logo.name}>
              {/* O espaço depois do ponto é onde a linha pode quebrar (sem ele a
                  lista virava uma palavra só e passava da tela em 360 px); o de
                  antes não quebra, para nenhuma linha começar com o ponto. */}
              {i > 0 && (
                <>
                  {'\u00A0'}
                  <span className="mx-1 text-[var(--text-tertiary)]" aria-hidden="true">
                    ·
                  </span>{' '}
                </>
              )}
              <span className="whitespace-nowrap">{logo.name}</span>
            </React.Fragment>
          ))}
        </p>
        <div className={`hidden sm:flex flex-wrap items-center gap-3 ${justify}`}>
          {logos.map((logo) => (
            <div key={logo.name} title={logo.name} className={`${cartao(logo)} h-12 px-4`}>
              <Logo logo={logo} altura={logo.legenda ? 'max-h-5' : 'max-h-6'} lado />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // A partir de seis logos a faixa vira grade: 2 por linha no celular (os
  // logos largos ocupam a linha inteira) e 4 a partir do tablet.
  const emGrade = logos.length > 5;
  const faixa = emGrade
    ? 'grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4'
    : `flex flex-wrap items-center gap-4 ${justify}`;
  return (
    <div className={`${faixa} ${className}`}>
      {logos.map((logo) => (
        <div
          key={logo.name}
          title={logo.name}
          className={`${cartao(logo)} ${
            emGrade ? `h-[4.5rem] sm:h-20 px-3 ${logo.largo ? 'col-span-2 sm:col-span-1' : ''}` : 'h-16 px-6'
          }`}
        >
          <Logo logo={logo} altura={logo.legenda ? 'max-h-6' : 'max-h-9'} />
        </div>
      ))}
    </div>
  );
}
