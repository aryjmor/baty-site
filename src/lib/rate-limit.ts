import "server-only";

/**
 * Minimal fixed-window rate limiter (per instance). Sufficient for launch on a single
 * region; replace with a shared store (Upstash/Redis or a Postgres table) when scaling out.
 */
const buckets = new Map<string, { count: number; reset: number }>();

export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || b.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return true;
  }
  b.count++;
  return b.count <= limit;
}

export const clientIp = (h: Headers) => (h.get("x-forwarded-for") ?? "").split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
