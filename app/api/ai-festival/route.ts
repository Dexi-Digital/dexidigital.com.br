import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { checkRateLimit, getClientIP, RATE_LIMITS } from '@/lib/rate-limit';
import { validarFeedbackEvento, montarEmailFeedback } from '@/lib/feedback-evento';

const isDev = process.env.NODE_ENV !== 'production';

const FROM_EMAIL = process.env.EMAIL_FROM || 'Dexi Digital <contato@dexidigital.com.br>';
// Destino próprio da página do evento; sem ele, a mesma caixa dos outros formulários.
const DESTINO =
  process.env.AI_FESTIVAL_NOTIFICATION_EMAIL ||
  process.env.INTERNAL_NOTIFICATION_EMAIL ||
  'contato@dexidigital.com.br';

const ERRO_ENVIO = 'Não foi possível enviar agora. Tente de novo em alguns minutos.';

let resendInstance: Resend | null = null;

function getResend(): Resend | null {
  if (!resendInstance) {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) return null;
    resendInstance = new Resend(apiKey);
  }
  return resendInstance;
}

/**
 * Resposta do formulário de /ai-festival. O e-mail é o único registro (ver
 * lib/feedback-evento.ts), então o envio é aguardado: se falhar, a pessoa vê
 * o erro e pode tentar de novo, em vez de achar que a resposta chegou.
 */
export async function POST(request: NextRequest) {
  try {
    const rateLimitResult = checkRateLimit(getClientIP(request), RATE_LIMITS.eventoFeedback);
    if (!rateLimitResult.success) {
      return NextResponse.json(
        { error: 'Muitas requisições. Por favor, aguarde alguns minutos.' },
        {
          status: 429,
          headers: {
            'Retry-After': String(rateLimitResult.resetIn),
            'X-RateLimit-Remaining': '0',
          },
        },
      );
    }

    let corpo: unknown;
    try {
      corpo = await request.json();
    } catch {
      return NextResponse.json({ error: 'Requisição inválida.' }, { status: 400 });
    }

    const resultado = validarFeedbackEvento(corpo);
    if (!resultado.ok) {
      return NextResponse.json({ error: resultado.erro }, { status: 400 });
    }

    const quando = new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });
    const { subject, html } = montarEmailFeedback(resultado.feedback, quando);

    const resend = getResend();
    if (!resend) {
      if (isDev) {
        // Sem chave do Resend na máquina de desenvolvimento: mostra o que seria enviado.
        console.log(`[ai-festival] e-mail não enviado (sem RESEND_API_KEY). Para: ${DESTINO} | ${subject}`);
        return NextResponse.json({ success: true });
      }
      console.error('[ai-festival] RESEND_API_KEY ausente: resposta não enviada');
      return NextResponse.json({ error: ERRO_ENVIO }, { status: 500 });
    }

    const { error } = await resend.emails.send({ from: FROM_EMAIL, to: DESTINO, subject, html });
    if (error) {
      console.error('[ai-festival] Resend error:', error);
      return NextResponse.json({ error: ERRO_ENVIO }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[ai-festival] erro:', error);
    return NextResponse.json({ error: ERRO_ENVIO }, { status: 500 });
  }
}
