import React from 'react';

/**
 * `src` é o logo do próprio grupo ou da concessionária, nunca o da montadora
 * sozinho: só com as argolas da Audi, por exemplo, o visitante lê a montadora
 * como cliente. Sem logo próprio, o nome aparece em texto. Marca de cliente só
 * com autorização dele (spec de reposicionamento, out/2026).
 */
export type ClientLogo = {
  name: string;
  src?: string;
  /** Arquivo feito para fundo escuro (texto branco no próprio logo). */
  fundoEscuro?: boolean;
  /** Logo empilhado (símbolo em cima, nome embaixo): precisa de mais altura para o nome dar leitura. */
  empilhado?: boolean;
};

/** Clientes automotivos (home + /automotivo) */
export const AUTOMOTIVE_CLIENTS: ClientLogo[] = [
  { name: 'Grupo Trivel', src: '/images/clients/trivel.png' },
  // Logo da concessionária (argolas com "Audi Center Uberlândia"), passado pela
  // Lorrayne em dez/2026. O audi-center.png antigo é só a marca da montadora.
  { name: 'Audi Center Uberlândia', src: '/images/clients/audi-center-uberlandia.png', empilhado: true },
  // BDG (Brasil Dealer Group) é o grupo dono da Euroville. Logo de texto branco.
  { name: 'BDG Brasil Dealer Group', src: '/images/clients/bdg.png', fundoEscuro: true },
  { name: 'Euroville GWM', src: '/images/clients/euroville-gwm.png' },
  // "Euroville / Uberlândia | Juiz de Fora" é texto branco no arquivo.
  { name: 'Euroville Royal Enfield', src: '/images/clients/euroville-royal-enfield.png', fundoEscuro: true },
  // Entrou em dez/2026 por decisão da Lorrayne, com o atendimento ainda por começar.
  { name: 'Euroville Zeekr', src: '/images/clients/euroville-zeekr.png' },
  { name: 'Attra Veículos', src: '/images/clients/attra.png' },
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
  { name: 'Audi Center Uberlândia', src: '/images/clients/audi-center-uberlandia.png', empilhado: true },
  { name: 'Attra Veículos', src: '/images/clients/attra.png' },
  { name: 'Euroville', src: '/images/clients/euroville-gwm.png' },
];

/** Clientes de construtoras/incorporadoras (/construtoras); na página, sempre "alguns dos clientes" */
export const CONSTRUCTION_CLIENTS: ClientLogo[] = [
  { name: 'TGV Empreendimentos', src: '/images/clients/tgv.png' },
];

/**
 * ClientLogos: barra de logos de clientes.
 * Cada logo fica num chip claro para garantir contraste (várias logos são escuras),
 * em escala de cinza suave que colore no hover. Sem next/image (formatos mistos: png/webp/svg).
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
  /** Cartões menores, para a faixa de confiança do hero. */
  compacto?: boolean;
}) {
  const justify = align === 'start' ? 'md:justify-start justify-center' : 'justify-center';
  // A partir de seis logos a faixa não cabe numa linha e, solta, quebra em
  // linhas desiguais (no celular, um logo largo fica sozinho). Vira grade com
  // cartões de mesma largura: 2 por linha no celular, 4 a partir do tablet.
  const emGrade = logos.length > 5;
  const faixa = emGrade
    ? 'grid grid-cols-2 sm:grid-cols-4 gap-4'
    : `flex flex-wrap items-center gap-4 ${justify}`;
  return (
    <div className={`${faixa} ${className}`}>
      {logos.map((logo) => (
        <div
          key={logo.name}
          title={logo.name}
          className={`flex items-center justify-center rounded-xl border border-[var(--border-subtle)] shadow-sm ${
            compacto ? 'h-12 px-4' : emGrade ? 'h-16 px-4' : 'h-16 px-6'
          } ${logo.fundoEscuro ? 'bg-[#111117]' : 'bg-white'}`}
        >
          {logo.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logo.src}
              alt={logo.name}
              loading={compacto ? 'eager' : 'lazy'}
              className={`${
                compacto
                  ? logo.empilhado
                    ? 'max-h-10'
                    : 'max-h-6'
                  : logo.empilhado
                    ? 'max-h-[3.25rem]'
                    : 'max-h-8'
              } w-auto object-contain grayscale opacity-80 transition duration-300 hover:grayscale-0 hover:opacity-100`}
            />
          ) : (
            // max-w quebra o nome em duas linhas: com ele numa linha só, o chip
            // ficava largo e a faixa de logos passava para duas linhas.
            <span className="max-w-[6rem] text-center text-sm font-semibold leading-tight tracking-tight text-[var(--color-gray-700)]">
              {logo.name}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
