/**
 * Rate limit en memoria (ventana deslizante simple).
 *
 * Suficiente para una instancia única (VPS / contenedor). En entornos serverless
 * cada instancia tiene su propio contador: para producción multi-instancia usar
 * un almacén compartido (Upstash Redis, Vercel KV, etc.).
 */
const hits = new Map<string, number[]>();

const MAX_KEYS = 5000;

export function rateLimit(key: string, limit = 5, windowMs = 10 * 60 * 1000): { ok: boolean; retryAfterSec: number } {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);

  if (recent.length >= limit) {
    const oldest = recent[0] ?? now;
    return { ok: false, retryAfterSec: Math.ceil((windowMs - (now - oldest)) / 1000) };
  }

  recent.push(now);
  hits.set(key, recent);

  if (hits.size > MAX_KEYS) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= windowMs)) hits.delete(k);
    }
  }
  return { ok: true, retryAfterSec: 0 };
}
