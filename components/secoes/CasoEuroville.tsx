/**
 * Case da campanha da Euroville. AGUARDA AUTORIZAÇÃO do cliente.
 *
 * Fica fora do site até duas coisas acontecerem: a variável de ambiente
 * SHOW_CASE_EUROVILLE=true no servidor e os textos abaixo preenchidos. Sem as
 * duas, o componente não renderiza nada. Nesta etapa o case não tem números:
 * quando forem autorizados, entram em `numeros`.
 */
const CASO = {
  etiqueta: 'Automotivo · campanha',
  titulo: '',
  descricao: '',
  numeros: [] as { valor: string; legenda: string }[],
};

export function casoEurovilleVisivel(): boolean {
  return process.env.SHOW_CASE_EUROVILLE === 'true' && CASO.titulo.trim() !== '' && CASO.descricao.trim() !== '';
}

export default function CasoEuroville({ className = '' }: { className?: string }) {
  if (!casoEurovilleVisivel()) return null;
  return (
    <article className={`card card-result p-6 md:p-8 text-left ${className}`}>
      <p className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-[var(--color-primary-100)] text-[#0D47A1] dark:bg-[var(--color-primary-900)]/30 dark:text-[var(--color-primary-300)]">
        {CASO.etiqueta}
      </p>
      <h3 className="text-h5 mt-4 mb-2">{CASO.titulo}</h3>
      <p className="text-body-sm text-[var(--text-secondary)]">{CASO.descricao}</p>
      {CASO.numeros.length > 0 && (
        <dl className="mt-4 grid grid-cols-2 gap-4">
          {CASO.numeros.map((n) => (
            <div key={n.legenda}>
              <dt className="text-number-lg text-result">{n.valor}</dt>
              <dd className="text-xs text-[var(--text-secondary)]">{n.legenda}</dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  );
}
