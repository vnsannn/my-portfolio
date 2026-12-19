export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

const buckets = new Map<string, number[]>();

export function checkRateLimit(
  key: string,
  limit = 5,
  windowMs = 60_000,
  now = Date.now(),
): RateLimitResult {
  const cutoff = now - windowMs;
  const existing = buckets.get(key) ?? [];
  const active = existing.filter((ts) => ts > cutoff);

  if (active.length >= limit) {
    const oldest = active[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    buckets.set(key, active);
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  active.push(now);
  buckets.set(key, active);
  return {
    allowed: true,
    remaining: Math.max(0, limit - active.length),
    retryAfterSeconds: 0,
  };
}

export function resetRateLimiter(): void {
  buckets.clear();
}
