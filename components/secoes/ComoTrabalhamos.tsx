import Link from 'next/link';

export interface Passo {
  titulo: string;
  texto: string;
}

/**
 * Os três passos do método. O terceiro muda por segmento: o que se mede na
 * concessionária (visita e venda) não é o que se mede na clínica (agendamento
 * e retorno).
 */
export function passosDoMetodo(medimos = 'visitas, agendamentos e vendas'): Passo[] {
  return [
    {
      titulo: 'Decidimos onde',
      texto: 'Conhecemos como você vende hoje e escolhemos o ponto em que a IA chega mais perto da venda.',
    },
    {
      titulo: 'Implementamos com o que você já usa',
      texto:
        'CRM, WhatsApp, agenda ou ERP. Quando o projeto pede, a Dexi Digital conecta os sistemas e deixa regras claras e a sua equipe no controle.',
    },
    {
      titulo: 'Prestamos contas em resultado',
      texto: `Acompanhamos ${medimos}. Você sabe o que funcionou e o que não funcionou.`,
    },
  ];
}

interface ComoTrabalhamosProps {
  titulo?: string;
  passos?: Passo[];
  link?: { href: string; texto: string };
  className?: string;
}

export default function ComoTrabalhamos({
  titulo = 'Como a gente trabalha',
  passos = passosDoMetodo(),
  link,
  className = 'bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]',
}: ComoTrabalhamosProps) {
  return (
    <section id="como-trabalhamos" className={`section ${className}`} aria-labelledby="como-trabalhamos-titulo">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <div className="section-header text-center">
            <h2 id="como-trabalhamos-titulo" className="text-h2">
              {titulo}
            </h2>
          </div>
          <ol className="grid md:grid-cols-3 gap-6">
            {passos.map((passo, i) => (
              <li key={passo.titulo} className="card p-6 md:p-8 text-left">
                <p className="text-overline mb-3">Passo {i + 1}</p>
                <h3 className="text-h5 mb-2">{passo.titulo}</h3>
                <p className="text-body-sm text-[var(--text-secondary)]">{passo.texto}</p>
              </li>
            ))}
          </ol>
          {link && (
            <p className="mt-8 text-center">
              <Link href={link.href} className="text-sm font-semibold text-[var(--text-link)] hover:underline">
                {link.texto}
              </Link>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
