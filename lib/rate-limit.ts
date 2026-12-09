/**
 * Simple in-memory rate limiter for API routes
 * For production, consider using Redis-based solutions like Upstash
 */

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

// In-memory store (resets on server restart). Uma contagem por limite: antes
// era uma só por IP, e as chamadas de /api/identify (uma por página visitada)
// gastavam a cota dos formulários de contato e newsletter.
const rateLimitStores = new Map<RateLimitConfig, Map<string, RateLimitEntry>>();

// Clean up expired entries periodically
setInterval(() => {
  const now = Date.now();
  for (const store of rateLimitStores.values()) {
    for (const [key, entry] of store.entries()) {
      if (now > entry.resetTime) {
        store.delete(key);
      }
    }
  }
}, 60000).unref?.(); // Clean up every minute; unref: não segura o processo (testes)

export interface RateLimitConfig {
  /** Maximum number of requests allowed in the window */
  maxRequests: number;
  /** Time window in seconds */
  windowSeconds: number;
}

export interface RateLimitResult {
  success: boolean;
  remaining: number;
  resetIn: number;
}

/**
 * Check rate limit for a given identifier (usually IP address)
 * @param identifier - Unique identifier for the client (e.g., IP address)
 * @param config - Rate limit configuration
 * @returns Rate limit result with success status and remaining requests
 */
export function checkRateLimit(
  identifier: string,
  config: RateLimitConfig
): RateLimitResult {
  const now = Date.now();
  const windowMs = config.windowSeconds * 1000;
  const key = identifier;

  let rateLimitStore = rateLimitStores.get(config);
  if (!rateLimitStore) {
    rateLimitStore = new Map();
    rateLimitStores.set(config, rateLimitStore);
  }
  const entry = rateLimitStore.get(key);

  // If no entry or expired, create new entry
  if (!entry || now > entry.resetTime) {
    rateLimitStore.set(key, {
      count: 1,
      resetTime: now + windowMs,
    });
    return {
      success: true,
      remaining: config.maxRequests - 1,
      resetIn: config.windowSeconds,
    };
  }

  // Increment count
  entry.count++;

  // Check if over limit
  if (entry.count > config.maxRequests) {
    return {
      success: false,
      remaining: 0,
      resetIn: Math.ceil((entry.resetTime - now) / 1000),
    };
  }

  return {
    success: true,
    remaining: config.maxRequests - entry.count,
    resetIn: Math.ceil((entry.resetTime - now) / 1000),
  };
}

/**
 * Get client IP from Next.js request
 * Handles various proxy headers used by Nginx, Cloudflare, etc.
 */
export function getClientIP(request: Request): string {
  // Reverse proxy (Nginx etc.)
  const xForwardedFor = request.headers.get('x-forwarded-for');
  if (xForwardedFor) {
    return xForwardedFor.split(',')[0].trim();
  }

  // Cloudflare
  const cfConnectingIP = request.headers.get('cf-connecting-ip');
  if (cfConnectingIP) {
    return cfConnectingIP;
  }

  // X-Real-IP (nginx, etc.)
  const xRealIP = request.headers.get('x-real-ip');
  if (xRealIP) {
    return xRealIP;
  }

  // Fallback
  return '127.0.0.1';
}

// Default rate limit configurations
export const RATE_LIMITS = {
  // Contact form: 5 requests per 5 minutes
  contactForm: { maxRequests: 5, windowSeconds: 300 },
  // Lead magnet: 10 requests per 10 minutes
  leadMagnet: { maxRequests: 10, windowSeconds: 600 },
  // Newsletter do blog: 5 requests per 10 minutes
  newsletter: { maxRequests: 5, windowSeconds: 600 },
  // Página de evento (/ai-festival): 30 por 10 minutos. Mais folgado que os
  // outros formulários porque quem recebe o link costuma abrir no celular, e a
  // operadora põe muita gente atrás do mesmo IP.
  eventoFeedback: { maxRequests: 30, windowSeconds: 600 },
  // Identify API: 30 requests per minute (higher for analytics)
  identify: { maxRequests: 30, windowSeconds: 60 },
} as const;

