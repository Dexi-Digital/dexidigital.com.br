'use client';

import { useState } from 'react';
import Link from 'next/link';
import { trackFormStart, trackFormSubmit } from '@/lib/tracking';
import { getWhatsAppUrl } from '@/lib/whatsapp';

const FORMULARIO = 'ai-festival-feedback';
const CAMPOS_INICIAIS = { nome: '', empresa: '', telefone: '', feedback: '', site: '' };
const ERRO_PADRAO = 'Não foi possível enviar agora. Tente de novo em alguns minutos.';
const WHATSAPP = getWhatsAppUrl('Olá! Estive no AI Festival em Uberlândia e quero deixar meu feedback.');

/**
 * Formulário do fim da página /ai-festival. Envia para /api/ai-festival, que
 * grava a resposta e avisa por e-mail. Regras dos campos: lib/feedback-evento.ts.
 */
export default function FeedbackForm() {
  const [campos, setCampos] = useState(CAMPOS_INICIAIS);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [erro, setErro] = useState('');
  // Só falha de envio oferece o WhatsApp; campo mal preenchido a pessoa corrige aqui.
  const [falhaDeEnvio, setFalhaDeEnvio] = useState(false);
  const [comecou, setComecou] = useState(false);

  const aoComecar = () => {
    if (comecou) return;
    setComecou(true);
    trackFormStart(FORMULARIO);
  };

  const aoMudar = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setCampos({ ...campos, [e.target.name]: e.target.value });
  };

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro('');
    setFalhaDeEnvio(false);

    if (campos.telefone.replace(/\D/g, '').length < 10) {
      setStatus('error');
      setErro('Informe um telefone com DDD.');
      return;
    }

    setStatus('loading');
    try {
      const resposta = await fetch('/api/ai-festival', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...campos, pagina: window.location.href }),
      });
      if (!resposta.ok) {
        const corpo = await resposta.json().catch(() => null);
        // 400 é campo recusado pelo servidor; o resto é falha de envio.
        setFalhaDeEnvio(resposta.status !== 400);
        setStatus('error');
        setErro(typeof corpo?.error === 'string' ? corpo.error : ERRO_PADRAO);
        trackFormSubmit(FORMULARIO, false);
        return;
      }
      setStatus('success');
      trackFormSubmit(FORMULARIO, true);
    } catch {
      // Sem rede ou resposta ilegível.
      setFalhaDeEnvio(true);
      setStatus('error');
      setErro(ERRO_PADRAO);
      trackFormSubmit(FORMULARIO, false);
    }
  };

  if (status === 'success') {
    return (
      <div className="card p-8 text-center" role="status">
        <div className="w-14 h-14 bg-[var(--color-success-100)] dark:bg-[var(--color-success-900)]/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <svg className="w-7 h-7 text-[var(--color-success-600)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-h4 mb-2">Resposta enviada</h3>
        <p className="text-body-sm text-[var(--text-secondary)]">
          Sua resposta foi registrada e vai para a Lorrayne. Se fizer sentido continuar a conversa, ela retorna pelo
          telefone que você informou.
        </p>
      </div>
    );
  }

  const campo =
    'w-full px-4 py-3 rounded-xl border border-[var(--border-default)] bg-[var(--bg-primary)] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-500)] focus:border-transparent transition-base';
  const rotulo = 'block text-sm font-medium text-[var(--text-primary)] mb-1.5';
  const opcional = <span className="font-normal text-[var(--text-tertiary)]">(opcional)</span>;

  return (
    <form onSubmit={enviar} onFocus={aoComecar} className="card p-6 sm:p-8 space-y-5" aria-describedby="feedback-aviso">
      <div>
        <label htmlFor="feedback-nome" className={rotulo}>
          Nome
        </label>
        <input
          id="feedback-nome"
          name="nome"
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          value={campos.nome}
          onChange={aoMudar}
          className={campo}
        />
      </div>

      <div>
        <label htmlFor="feedback-empresa" className={rotulo}>
          Empresa
        </label>
        <input
          id="feedback-empresa"
          name="empresa"
          type="text"
          autoComplete="organization"
          required
          maxLength={200}
          value={campos.empresa}
          onChange={aoMudar}
          className={campo}
        />
      </div>

      <div>
        <label htmlFor="feedback-telefone" className={rotulo}>
          Telefone ou WhatsApp
        </label>
        <input
          id="feedback-telefone"
          name="telefone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          maxLength={25}
          value={campos.telefone}
          onChange={aoMudar}
          className={campo}
          placeholder="(34) 90000-0000"
        />
      </div>

      <div>
        <label htmlFor="feedback-texto" className={rotulo}>
          O que você achou do evento? {opcional}
        </label>
        <textarea
          id="feedback-texto"
          name="feedback"
          rows={5}
          maxLength={2000}
          value={campos.feedback}
          onChange={aoMudar}
          className={campo}
          aria-describedby="feedback-dica"
        />
        <p id="feedback-dica" className="mt-1.5 text-xs text-[var(--text-tertiary)]">
          Vale contar também o que você quer fazer com IA na sua empresa.
        </p>
      </div>

      {/* Campo-isca: fora da tela e do teclado; só robô preenche. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="feedback-site">Site</label>
        <input
          id="feedback-site"
          name="site"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={campos.site}
          onChange={aoMudar}
        />
      </div>

      {status === 'error' && (
        <div
          className="p-4 bg-[var(--color-error-50)] dark:bg-[var(--color-error-900)]/20 border border-[var(--color-error-200)] dark:border-[var(--color-error-800)] rounded-xl"
          role="alert"
        >
          <p className="text-sm text-[var(--color-error-600)]">
            {erro}
            {falhaDeEnvio && (
              <>
                {' '}
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="underline font-medium">
                  Ou fale com a gente pelo WhatsApp.
                </a>
              </>
            )}
          </p>
        </div>
      )}

      <button type="submit" disabled={status === 'loading'} className="btn btn-lg btn-money w-full">
        {status === 'loading' ? 'Enviando…' : 'Enviar para a Lorrayne'}
      </button>

      <p id="feedback-aviso" className="text-xs text-[var(--text-tertiary)]">
        Usamos seus dados só para responder a você sobre o evento e a consultoria, conforme a{' '}
        <Link href="/politica-de-privacidade-fykos" className="underline hover:text-[var(--text-link)]">
          política de privacidade
        </Link>
        .
      </p>
    </form>
  );
}
