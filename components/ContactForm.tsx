'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { trackFormStart, trackFormSubmit } from '@/lib/tracking';
import { rotuloCta, ehSegmentoCta } from '@/lib/cta';
import { digitosWhatsApp, mascaraWhatsApp, MENSAGEM_MAX } from '@/lib/lead-conversa';

const CAMPOS_INICIAIS = { nome: '', empresa: '', whatsapp: '', mensagem: '', website: '' };

const CHAVES_UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];

const ERRO_PADRAO =
  'Não foi possível enviar agora. Tente novamente ou escreva para contato@dexidigital.com.br';
const ERRO_WHATSAPP = 'Informe um WhatsApp com DDD, como (34) 99999-0000.';

const NOME_DO_FORMULARIO = 'contact_form';

// De onde a pessoa veio: botão clicado (?cta=), segmento da página (?seg=),
// endereço atual e UTMs presentes na URL.
function rastreioDaPagina() {
  const params = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = {};
  for (const chave of CHAVES_UTM) {
    const valor = params.get(chave);
    if (valor) utm[chave] = valor;
  }
  const seg = params.get('seg');
  return {
    cta: params.get('cta') ?? 'direto',
    segmento: ehSegmentoCta(seg) ? seg : 'geral',
    pagina: window.location.href,
    utm,
  };
}

export default function ContactForm() {
  const [formData, setFormData] = useState(CAMPOS_INICIAIS);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [erroWhatsApp, setErroWhatsApp] = useState('');
  const iniciou = useRef(false);
  const campoWhatsApp = useRef<HTMLInputElement | null>(null);

  const aoFocar = () => {
    if (iniciou.current) return;
    iniciou.current = true;
    trackFormStart(NOME_DO_FORMULARIO);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === 'whatsapp') {
      setFormData({ ...formData, whatsapp: mascaraWhatsApp(value) });
      if (erroWhatsApp) setErroWhatsApp('');
      return;
    }
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // WhatsApp inválido: o erro aparece junto ao campo e nada do que foi digitado some.
    if (!digitosWhatsApp(formData.whatsapp)) {
      setErroWhatsApp(ERRO_WHATSAPP);
      setStatus('idle');
      campoWhatsApp.current?.focus();
      return;
    }

    setStatus('loading');
    const eventId = crypto.randomUUID();

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, origem: 'dexi', ...rastreioDaPagina(), eventId }),
      });

      if (!response.ok) {
        const corpo = await response.json().catch(() => null);
        if (response.status === 400 && corpo?.campo === 'whatsapp') {
          setErroWhatsApp(typeof corpo.error === 'string' ? corpo.error : ERRO_WHATSAPP);
          setStatus('idle');
          campoWhatsApp.current?.focus();
          return;
        }
        throw new Error(response.status === 400 && typeof corpo?.error === 'string' ? corpo.error : ERRO_PADRAO);
      }

      setStatus('success');
      trackFormSubmit(NOME_DO_FORMULARIO, true, eventId);
      setFormData(CAMPOS_INICIAIS);
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error && error.message ? error.message : ERRO_PADRAO);
      trackFormSubmit(NOME_DO_FORMULARIO, false);
    }
  };

  if (status === 'success') {
    return (
      <div className="text-center py-8 animate-fade-in-up" role="status">
        <div className="w-16 h-16 bg-[var(--color-success-100)] dark:bg-[var(--color-success-900)]/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-[var(--color-success-600)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="text-h4 mb-2">Recebido.</p>
        <p className="text-body-sm text-[var(--text-secondary)]">
          A Lorrayne vai falar com você pelo WhatsApp para combinar o horário da conversa de 30 minutos.
        </p>
      </div>
    );
  }

  const inputClasses =
    'w-full px-4 py-3 rounded-xl border border-[var(--border-default)] bg-[var(--bg-primary)] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-500)] focus:border-transparent transition-base';
  const labelClasses = 'block text-sm font-medium text-[var(--text-primary)] mb-1.5';
  const opcional = <span className="font-normal text-[var(--text-secondary)]">(opcional)</span>;

  return (
    <form onSubmit={handleSubmit} onFocus={aoFocar} className="space-y-5" noValidate={false}>
      <div>
        <label htmlFor="nome" className={labelClasses}>
          Nome
        </label>
        <input
          type="text"
          id="nome"
          name="nome"
          required
          maxLength={100}
          autoComplete="name"
          value={formData.nome}
          onChange={handleChange}
          className={inputClasses}
        />
      </div>

      <div>
        <label htmlFor="empresa" className={labelClasses}>
          Empresa
        </label>
        <input
          type="text"
          id="empresa"
          name="empresa"
          required
          maxLength={200}
          autoComplete="organization"
          value={formData.empresa}
          onChange={handleChange}
          className={inputClasses}
        />
      </div>

      <div>
        <label htmlFor="whatsapp" className={labelClasses}>
          WhatsApp
        </label>
        <input
          ref={campoWhatsApp}
          type="tel"
          inputMode="tel"
          id="whatsapp"
          name="whatsapp"
          required
          autoComplete="tel"
          value={formData.whatsapp}
          onChange={handleChange}
          className={inputClasses}
          placeholder="(00) 00000-0000"
          aria-invalid={erroWhatsApp ? true : undefined}
          aria-describedby={erroWhatsApp ? 'whatsapp-erro' : undefined}
        />
        {erroWhatsApp && (
          <p id="whatsapp-erro" role="alert" className="mt-1.5 text-sm text-[var(--color-error-600)]">
            {erroWhatsApp}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="mensagem" className={labelClasses}>
          Em uma frase, como você vende hoje? {opcional}
        </label>
        <textarea
          id="mensagem"
          name="mensagem"
          rows={3}
          maxLength={MENSAGEM_MAX}
          value={formData.mensagem}
          onChange={handleChange}
          className={inputClasses}
          placeholder="Ex.: vendemos carros seminovos pelo WhatsApp e pela loja."
        />
      </div>

      {/* Campo-isca contra robôs: fora da tela, do teclado e do leitor de tela. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Não preencha este campo</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={handleChange}
        />
      </div>

      {status === 'error' && (
        <div className="p-4 bg-[var(--color-error-50)] dark:bg-[var(--color-error-900)]/20 border border-[var(--color-error-200)] dark:border-[var(--color-error-800)] rounded-xl animate-fade-in" role="alert">
          <p className="text-sm text-[var(--color-error-600)]">{errorMessage}</p>
        </div>
      )}

      <button type="submit" disabled={status === 'loading'} className="btn btn-lg btn-money w-full justify-center text-center whitespace-normal leading-snug">
        {status === 'loading' ? 'Enviando...' : rotuloCta('geral')}
      </button>

      <p className="text-xs text-[var(--text-secondary)] text-center">
        Ao enviar, você concorda com a{' '}
        <Link href="/politica-de-privacidade-fykos" className="underline hover:text-[var(--text-primary)]">
          Política de Privacidade
        </Link>
        . Não pedimos dados confidenciais nesta etapa.
      </p>
    </form>
  );
}
