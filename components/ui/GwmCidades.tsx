import React from 'react';

/**
 * Cidades de Minas Gerais em que a Dexi atende a concessionária GWM.
 * Lista passada pela Lorrayne em dez/2026. Só entra cidade confirmada por ela.
 */
export const CIDADES_GWM = [
  'Ipatinga',
  'Uberlândia',
  'Pouso Alegre',
  'Juiz de Fora',
  'Uberaba',
  'Governador Valadares',
  'Passos',
  'Varginha',
  'Patos de Minas',
] as const;

/**
 * GwmCidades: fica logo abaixo da faixa de logos de clientes automotivos.
 * O texto fala em "concessionárias GWM" para o visitante não ler a montadora
 * como cliente (mesmo cuidado dos logos em ClientLogos).
 */
export default function GwmCidades({ className = '' }: { className?: string }) {
  return (
    <div className={`text-center ${className}`}>
      <p className="text-body-sm text-[var(--text-secondary)] mb-3">
        Concessionárias GWM que atendemos em Minas Gerais
      </p>
      <ul className="flex flex-wrap justify-center gap-2">
        {CIDADES_GWM.map((cidade) => (
          <li
            key={cidade}
            className="rounded-full border border-[var(--border-subtle)] px-3 py-1 text-sm text-[var(--text-secondary)]"
          >
            {cidade}
          </li>
        ))}
      </ul>
    </div>
  );
}
