/**
 * Rate limiting: per visitor (IP) and a global daily cap that protects the free Gemini quota.
 * Uses Upstash Redis over REST when UPSTASH_REDIS_REST_URL / _TOKEN are set (shared across all server
 * instances). Otherwise it falls back to in-memory counters, which are per server instance: good enough
 * to stop casual abuse, but not a hard guarantee on serverless.
 */

type Rule = { name: string; limit: number; windowSec: number };

const IP_RULES: Rule[] = [
  { name: "min", limit: 5, windowSec: 60 },
  { name: "hour", limit: 25, windowSec: 3600 },
  { name: "day", limit: 50, windowSec: 86400 },
];
const GLOBAL_RULE = (): Rule => ({ name: "global-day", limit: Number(process.env.CHAT_DAILY_CAP) || 400, windowSec: 86400 });

export type RateResult = { ok: true } | { ok: false; retryAfter: number; scope: "ip" | "global" };

const memory = new Map<string, { count: number; resetAt: number }>();

function hitMemory(key: string, rule: Rule, now: number) {
  let e = memory.get(key);
  if (!e || e.resetAt <= now) {
    e = { count: 0, resetAt: now + rule.windowSec * 1000 };
    memory.set(key, e);
  }
  e.count++;
  if (memory.size > 5000) for (const [k, v] of memory) if (v.resetAt <= now) memory.delete(k);
  return { count: e.count, ttl: Math.max(1, Math.ceil((e.resetAt - now) / 1000)) };
}

async function hitUpstash(url: string, token: string, key: string, rule: Rule) {
  const res = await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify([["INCR", key], ["EXPIRE", key, String(rule.windowSec), "NX"], ["TTL", key]]),
    cache: "no-store",
  });
  if (!res.ok) throw new Error("rate limit store unavailable");
  const out = (await res.json()) as { result: number }[];
  return { count: Number(out[0].result), ttl: Math.max(1, Number(out[2].result)) };
}

export async function checkRate(ip: string): Promise<RateResult> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  const now = Date.now();
  const checks: { key: string; rule: Rule; scope: "ip" | "global" }[] = [
    ...IP_RULES.map((rule) => ({ key: `chat:${rule.name}:${ip}`, rule, scope: "ip" as const })),
    { key: "chat:global-day", rule: GLOBAL_RULE(), scope: "global" as const },
  ];
  let worst: RateResult = { ok: true };
  for (const c of checks) {
    let hit: { count: number; ttl: number };
    try {
      hit = url && token ? await hitUpstash(url, token, c.key, c.rule) : hitMemory(c.key, c.rule, now);
    } catch {
      hit = hitMemory(c.key, c.rule, now); // the shared store is down: still limit per instance
    }
    if (hit.count > c.rule.limit && (worst.ok || hit.ttl > worst.retryAfter)) worst = { ok: false, retryAfter: hit.ttl, scope: c.scope };
  }
  return worst;
}
