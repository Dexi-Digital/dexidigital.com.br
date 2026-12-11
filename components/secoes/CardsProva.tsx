/**
 * Os dois resultados que podem ser publicados (handoff de dez/2026): a venda
 * do Audi RS Q8 e os 1.230 leads processados. O valor do pipeline sempre vem
 * com a nota de que não é receita fechada. Nenhum outro número entra aqui sem
 * autorização.
 */
export const NOTA_PIPELINE = 'Pipeline mapeado não é receita fechada.';

const etiqueta =
  'inline-block px-3 py-1 text-xs font-semibold rounded-full bg-[var(--color-primary-100)] text-[#0D47A1] dark:bg-[var(--color-primary-900)]/30 dark:text-[var(--color-primary-300)]';

export default function CardsProva({ className = '' }: { className?: string }) {
  return (
    <div className={`grid md:grid-cols-2 gap-6 text-left ${className}`}>
      <article className="card card-result p-6 md:p-8">
        <p className={etiqueta}>Automotivo · alto ticket</p>
        <p className="text-number-lg text-result mt-4 mb-2">R$ 1 milhão</p>
        <p className="text-body-sm text-[var(--text-secondary)]">
          Um Audi RS Q8 vendido em 15 dias, conduzido por IA do primeiro contato ao fechamento.
        </p>
      </article>
      <article className="card card-result p-6 md:p-8">
        <p className={etiqueta}>Automotivo · duas rodas premium</p>
        <p className="text-number-lg text-result mt-4 mb-2">1.230 leads</p>
        <p className="text-body-sm text-[var(--text-secondary)]">
          processados, com R$ 1.792.818,22 em pipeline mapeado.
        </p>
        <p className="mt-3 text-xs text-[var(--text-secondary)]">{NOTA_PIPELINE}</p>
      </article>
    </div>
  );
}
