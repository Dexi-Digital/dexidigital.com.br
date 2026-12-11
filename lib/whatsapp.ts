/**
 * WhatsApp da Dexi Digital.
 *
 * Desde o reposicionamento de dez/2026 existe uma mensagem pré-preenchida só,
 * a do CTA único (lib/cta.ts). As chaves antigas continuam exportadas porque
 * são importadas em vários lugares, mas todas apontam para a mesma mensagem.
 */
import { mensagemWhatsApp, type SegmentoCta } from './cta.ts';

export const WHATSAPP_PHONE = '5511991847629';
export const WHATSAPP_EXIBICAO = '(11) 99184-7629';

export const WHATSAPP_MESSAGES = {
  default: mensagemWhatsApp('geral'),
  diagnostic: mensagemWhatsApp('geral'),
  automotivo: mensagemWhatsApp('automotivo'),
  contact: mensagemWhatsApp('geral'),
} as const;

/** URL do WhatsApp com a mensagem do CTA único para o segmento. */
export function urlWhatsApp(seg: SegmentoCta = 'geral'): string {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(mensagemWhatsApp(seg))}`;
}

/**
 * Generate WhatsApp URL with pre-filled message
 */
export function getWhatsAppUrl(message: keyof typeof WHATSAPP_MESSAGES | string = 'default'): string {
  const text = WHATSAPP_MESSAGES[message as keyof typeof WHATSAPP_MESSAGES] || message;
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(text)}`;
}

/** Nome legado (era o "diagnóstico"); mantido porque é importado em vários lugares. */
export const WHATSAPP_DIAGNOSTIC_URL = getWhatsAppUrl('diagnostic');

export const WHATSAPP_AUTOMOTIVO_URL = getWhatsAppUrl('automotivo');
