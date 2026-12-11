import Link from 'next/link';
import CtaUnico from '@/components/ui/CtaUnico';

export default function NotFound() {
  return (
    <main className="min-h-[70vh] bg-[var(--bg-primary)] flex items-center justify-center py-20">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          {/* Error Code */}
          <p className="text-display-gradient text-8xl font-bold mb-4">404</p>
          
          {/* Headline */}
          <h1 className="text-h2 text-[var(--text-primary)] mb-4">
            Página não encontrada
          </h1>
          
          {/* Description */}
          <p className="text-lead text-[var(--text-secondary)] mb-8">
            Este endereço não existe mais. Boa parte do conteúdo antigo mudou de
            lugar quando reformulamos o site. Pode ser que o que você procura
            esteja abaixo.
          </p>

          {/* Quick Links */}
          <div className="card p-6 mb-8 text-left">
            <h2 className="text-h5 mb-4 text-[var(--text-primary)]">Conteúdo</h2>
            <ul className="space-y-3 mb-6">
              <li>
                <Link href="/blog" className="text-[var(--text-link)] hover:underline flex items-center gap-2">
                  <span>→</span>
                  <span><strong>Blog</strong>: artigos sobre onde a venda se perde entre o contato entrar e o negócio fechar</span>
                </Link>
              </li>
              <li>
                <Link href="/glossario-ia-automotiva" className="text-[var(--text-link)] hover:underline flex items-center gap-2">
                  <span>→</span>
                  <span><strong>Glossário</strong>: definições de termos de IA, dados e operação comercial</span>
                </Link>
              </li>
              <li>
                <Link href="/cases" className="text-[var(--text-link)] hover:underline flex items-center gap-2">
                  <span>→</span>
                  <span><strong>Cases</strong>: resultados documentados de clientes</span>
                </Link>
              </li>
            </ul>

            <h2 className="text-h5 mb-4 text-[var(--text-primary)]">Por segmento</h2>
            <ul className="space-y-3">
              <li>
                <Link href="/automotivo" className="text-[var(--text-link)] hover:underline flex items-center gap-2">
                  <span>→</span>
                  <span><strong>Concessionárias</strong>: do primeiro contato à visita na loja e à venda</span>
                </Link>
              </li>
              <li>
                <Link href="/construtoras" className="text-[var(--text-link)] hover:underline flex items-center gap-2">
                  <span>→</span>
                  <span><strong>Construtoras e incorporadoras</strong>: do lançamento à carteira em dia</span>
                </Link>
              </li>
              <li>
                <Link href="/clinicas" className="text-[var(--text-link)] hover:underline flex items-center gap-2">
                  <span>→</span>
                  <span><strong>Clínicas</strong>: da primeira conversa ao retorno do paciente</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* CTA único; a volta para a home é link de texto */}
          <CtaUnico local="cta-final" seg="geral" />
          <p className="mt-6">
            <Link href="/" className="text-sm font-semibold text-[var(--text-link)] hover:text-[var(--text-link-hover)] hover:underline">
              Voltar para a home
            </Link>
          </p>

          {/* Trust Signal */}
          <p className="text-sm text-[var(--text-tertiary)] mt-8">
            Dexi Digital: IA só vale se terminar em venda.
          </p>
        </div>
      </div>
    </main>
  );
}

