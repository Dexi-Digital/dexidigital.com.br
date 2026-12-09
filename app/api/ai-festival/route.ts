import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { checkRateLimit, getClientIP, RATE_LIMITS } from '@/lib/rate-limit';
import { validarFeedbackEvento, montarEmailFeedback } from '@/lib/feedback-evento';
import { salvarRespostaEvento, marcarEmailEnviado } from '@/lib/evento-db';

const EVENTO = 'ai-festival';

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

/** Aviso por e-mail. Devolve se saiu; nunca lança. */
async function avisarPorEmail(subject: string, html: string): Promise<boolean> {
  const resend = getResend();
  if (!resend) {
    console.warn('[ai-festival] RESEND_API_KEY ausente: resposta gravada no banco, e-mail não enviado');
    return false;
  }
  try {
    const { error } = await resend.emails.send({ from: FROM_EMAIL, to: DESTINO, subject, html });
    if (error) {
      console.error('[ai-festival] Resend error:', error);
      return false;
    }
    return true;
  } catch (error) {
    console.error('[ai-festival] falha no envio do e-mail:', error);
    return false;
  }
}

/**
 * Resposta do formulário de /ai-festival. Grava no banco interno
 * (lib/evento-db.ts) e avisa por e-mail. A pessoa só vê erro se as duas
 * coisas falharem: enquanto uma delas der certo, a resposta não se perdeu.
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
    const { feedback } = resultado;

    let id: number | null = null;
    try {
      id = salvarRespostaEvento(EVENTO, feedback);
    } catch (error) {
      console.error('[ai-festival] falha ao gravar no banco:', error);
    }

    const quando = new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });
    const { subject, html } = montarEmailFeedback(feedback, quando);
    const emailEnviado = await avisarPorEmail(subject, html);

    if (id === null && !emailEnviado) {
      return NextResponse.json({ error: ERRO_ENVIO }, { status: 500 });
    }
    if (id !== null && emailEnviado) {
      try {
        marcarEmailEnviado(id);
      } catch (error) {
        console.error('[ai-festival] falha ao marcar e-mail enviado:', error);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[ai-festival] erro:', error);
    return NextResponse.json({ error: ERRO_ENVIO }, { status: 500 });
  }
}
