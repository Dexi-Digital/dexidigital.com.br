/**
 * Tracking & Analytics Events for Dexi Digital
 * 
 * Este arquivo centraliza todos os eventos de tracking para otimização de conversão.
 * Eventos são enviados para Google Analytics 4 (gtag) e podem ser estendidos para outras plataformas.
 */

// Tipos de eventos
export type TrackingEventCategory = 
  | 'cta_click'
  | 'form_submit'
  | 'material_download'
  | 'scroll_depth'
  | 'section_view'
  | 'calculator_use'
  | 'whatsapp_click'
  | 'door_click'
  | 'fykos_click'
  | 'page_engagement';

export interface TrackingEvent {
  category: TrackingEventCategory;
  action: string;
  label?: string;
  value?: number;
  custom_data?: Record<string, string | number | boolean>;
}

// Declaração global do gtag e do oaiq (OpenAI Ads Pixel)
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    oaiq?: (...args: unknown[]) => void;
  }
}

/**
 * Envia evento para Google Analytics 4
 */
export function trackEvent(event: TrackingEvent): void {
  if (typeof window === 'undefined') return;

  // Google Analytics 4
  if (window.gtag) {
    window.gtag('event', event.action, {
      event_category: event.category,
      event_label: event.label,
      value: event.value,
      ...event.custom_data,
    });
  }

  // Console log para debug em desenvolvimento
  if (process.env.NODE_ENV === 'development') {
    console.log('[Dexi Digital Tracking]', event);
  }
}

/**
 * Envia evento de conversão para o OpenAI Ads Pixel (tráfego de anúncios no ChatGPT)
 */
export function trackOpenAIConversion(
  eventName: string,
  data?: Record<string, string | number>,
  eventId?: string
): void {
  if (typeof window === 'undefined') return;

  if (window.oaiq) {
    const payload = {
      type: 'customer_action',
      amount: 0,
      currency: 'USD',
      ...data,
    };
    // eventId permite deduplicar com o mesmo evento enviado pelo servidor (Conversions API)
    if (eventId) {
      window.oaiq('measure', eventName, payload, { event_id: eventId });
    } else {
      window.oaiq('measure', eventName, payload);
    }
  }

  if (process.env.NODE_ENV === 'development') {
    console.log('[Dexi Digital Tracking][OpenAI Ads]', eventName, data, eventId);
  }
}

// ============================================
// EVENTOS DE CTA (Calls to Action)
// ============================================

/**
 * `instagram` quando a página está aberta no navegador do Instagram ou do
 * Facebook (handoff mobile, 4.10). Só leitura: nada no layout depende disso.
 */
export function contextoUa(): Record<string, string> {
  if (typeof navigator === 'undefined') return {};
  return /Instagram|FBAN|FBAV/i.test(navigator.userAgent) ? { ua_context: 'instagram' } : {};
}

/**
 * Clique no CTA único. No GA o evento se chama `cta_click`:
 * `cta_location` é o local do botão (o mesmo valor de `?cta=`), `cta_variant`
 * é o segmento (o mesmo de `?seg=`) e `cta_label` é o texto do botão.
 */
export function trackCTAClick(ctaName: string, location: string, variant?: string, label?: string): void {
  trackEvent({
    category: 'cta_click',
    action: 'cta_click',
    label: ctaName,
    custom_data: {
      cta_location: location,
      cta_variant: variant || 'geral',
      ...(label ? { cta_label: label } : {}),
      ...contextoUa(),
    },
  });
}

export function trackWhatsAppClick(location: string, message?: string): void {
  trackEvent({
    category: 'whatsapp_click',
    action: 'whatsapp_click',
    label: location,
    custom_data: {
      message_type: message || 'cta_unico',
      cta_location: location,
      ...contextoUa(),
    },
  });
}

/** Clique numa das três portas de entrada da home. */
export function trackDoorClick(segmento: string): void {
  trackEvent({
    category: 'door_click',
    action: 'door_click',
    label: segmento,
    custom_data: { segmento },
  });
}

/** Clique em qualquer link para o Fykos. `origem` é a página em que o link está. */
export function trackFykosClick(origem: string): void {
  trackEvent({
    category: 'fykos_click',
    action: 'fykos_click',
    label: origem,
    custom_data: { origem },
  });
}

// ============================================
// EVENTOS DE FORMULÁRIO
// ============================================

export function trackFormStart(formName: string): void {
  trackEvent({
    category: 'form_submit',
    action: 'form_start',
    label: formName,
  });
}

export function trackFormSubmit(formName: string, success: boolean, eventId?: string): void {
  trackEvent({
    category: 'form_submit',
    action: success ? 'form_success' : 'form_error',
    label: formName,
    ...(success ? { custom_data: contextoUa() } : {}),
  });

  if (success) {
    trackOpenAIConversion('lead_created', { form_name: formName }, eventId);
  }
}

// ============================================
// EVENTOS DE MATERIAIS
// ============================================

export function trackMaterialDownload(
  materialName: string,
  materialType: string,
  eventId?: string
): void {
  trackEvent({
    category: 'material_download',
    action: 'download',
    label: materialName,
    custom_data: {
      material_type: materialType,
    },
  });

  trackOpenAIConversion(
    'lead_created',
    { material_name: materialName, material_type: materialType },
    eventId
  );
}

export function trackCalculatorUse(step: string, values?: Record<string, number>): void {
  trackEvent({
    category: 'calculator_use',
    action: step,
    label: 'roi_calculator',
    custom_data: values as Record<string, number> | undefined,
  });
}

// ============================================
// EVENTOS DE SCROLL E ENGAJAMENTO
// ============================================

export function trackScrollDepth(depth: number, pagePath: string): void {
  trackEvent({
    category: 'scroll_depth',
    action: 'scroll_depth',
    label: pagePath,
    value: depth,
    custom_data: { percent_scrolled: depth },
  });
}

export function trackSectionView(sectionName: string, pagePath: string): void {
  trackEvent({
    category: 'section_view',
    action: 'section_view',
    label: sectionName,
    custom_data: {
      page_path: pagePath,
    },
  });
}

