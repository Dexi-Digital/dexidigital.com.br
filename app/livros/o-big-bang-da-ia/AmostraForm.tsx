'use client';

import { useState } from 'react';
import Link from 'next/link';
import { trackFormStart, trackMaterialDownload } from '@/lib/tracking';

/**
 * Pedido da amostra (Prefácio + Capítulo 4). O PDF não fica em /public: sai
 * anexado ao e-mail pela /api/lead-magnet, para a lista de leitores existir.
 */
export default function AmostraForm() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState('');
  const [comecou, setComecou] = useState(false);

  const aoComecar = () => {
    if (comecou) return;
    setComecou(true);
    trackFormStart('amostra-livro-big-bang-da-ia');
  };

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnviando(true);
    setErro('');
    const eventId = typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : String(Date.now());

    try {
      const resposta = await fetch('/api/lead-magnet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email, type: 'livro', title: 'Amostra do livro O Big Bang da IA', eventId }),
      });
      const dados = await resposta.json();
      if (!resposta.ok) throw new Error(dados.error || 'Erro ao enviar');
      trackMaterialDownload('O Big Bang da IA: amostra', 'livro', eventId);
      setEnviado(true);
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Não foi possível enviar agora. Tente de novo em alguns minutos.');
    } finally {
      setEnviando(false);
    }
  };

  if (enviado) {
    return (
      <div className="card p-8 text-center" role="status">
        <p className="text-h4 text-[var(--text-primary)] mb-2">Amostra enviada</p>
        <p className="text-body-sm text-[var(--text-secondary)]">
          O PDF está a caminho de <strong>{email}</strong>. Se não aparecer em alguns minutos, olhe a caixa de spam ou
          promoções.
        </p>
      </div>
    );
  }

  const campo =
    'w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-500)] focus:border-transparent transition-base';
  const rotulo = 'block text-sm font-medium text-[var(--text-primary)] mb-1.5';

  return (
    <form onSubmit={enviar} onFocus={aoComecar} className="card p-8 space-y-5" aria-describedby="amostra-aviso">
      <div>
        <label htmlFor="amostra-nome" className={rotulo}>
          Nome
        </label>
        <input
          id="amostra-nome"
          name="nome"
          type="text"
          autoComplete="given-name"
          required
          maxLength={100}
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className={campo}
          placeholder="Seu nome"
        />
      </div>
      <div>
        <label htmlFor="amostra-email" className={rotulo}>
          E-mail
        </label>
        <input
          id="amostra-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={campo}
          placeholder="voce@empresa.com.br"
        />
      </div>
      {erro && (
        <p className="text-sm text-red-600" role="alert">
          {erro}
        </p>
      )}
      <button type="submit" disabled={enviando} className="btn btn-primary w-full disabled:opacity-60">
        {enviando ? 'Enviando…' : 'Receber o capítulo 4 por e-mail'}
      </button>
      <p id="amostra-aviso" className="text-xs text-[var(--text-tertiary)]">
        PDF com o Prefácio e o Capítulo 4 (14 páginas). Usamos seu e-mail para enviar a amostra, conforme a{' '}
        <Link href="/politica-de-privacidade-fykos" className="underline hover:text-[var(--color-primary-500)]">
          política de privacidade
        </Link>
        .
      </p>
    </form>
  );
}
