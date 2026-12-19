export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

const buckets = new Map<string, number[]>();

const MAX_BUCKETS = 500;

function pruneExpiredBuckets(cutoff: number): void {
  for (const [k, timestamps] of buckets.entries()) {
    const active = timestamps.filter((ts) => ts > cutoff);
    if (active.length === 0) {
      buckets.delete(k);
    } else if (active.length !== timestamps.length) {
      buckets.set(k, active);
    }
  }
}

export function checkRateLimit(
  key: string,
  limit = 5,
  windowMs = 60_000,
  now = Date.now(),
): RateLimitResult {
  const cutoff = now - windowMs;
  if (buckets.size > MAX_BUCKETS) {
    pruneExpiredBuckets(cutoff);
  }
  const existing = buckets.get(key) ?? [];
  const active = existing.filter((ts) => ts > cutoff);

  if (active.length === 0 && existing.length > 0) {
    buckets.delete(key);
  }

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
