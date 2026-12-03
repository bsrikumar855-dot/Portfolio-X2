import { GITHUB_USER } from "@/data/site";

export type Day = { date: string; level: 0 | 1 | 2 | 3 | 4; count: number; week: number; dow: number };
export type Contributions = { total: number; from: string; to: string; weeks: number; days: Day[] };

/**
 * Reads the public contribution calendar from github.com (no token needed). It is refreshed at most twice a day.
 * If GitHub is unreachable or changes its markup, this returns null and the section is simply left out.
 */
export async function getContributions(user = GITHUB_USER): Promise<Contributions | null> {
  try {
    const res = await fetch(`https://github.com/users/${user}/contributions`, { headers: { Accept: "text/html" }, next: { revalidate: 43200 } });
    if (!res.ok) return null;
    return parse(await res.text());
  } catch {
    return null;
  }
}

export function parse(html: string): Contributions | null {
  const counts = new Map<string, number>();
  for (const m of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const n = /^(\d[\d,]*) contribution/.exec(m[2].trim());
    counts.set(m[1], n ? Number(n[1].replace(/,/g, "")) : 0);
  }

  const days: Day[] = [];
  for (const m of html.matchAll(/<td\b[^>]*>/g)) {
    const tag = m[0];
    const date = /data-date="(\d{4}-\d{2}-\d{2})"/.exec(tag)?.[1];
    const level = /data-level="([0-4])"/.exec(tag)?.[1];
    const id = /\bid="contribution-day-component-(\d)-(\d+)"/.exec(tag);
    if (!date || level === undefined || !id) continue;
    const key = `contribution-day-component-${id[1]}-${id[2]}`;
    days.push({ date, level: Number(level) as Day["level"], count: counts.get(key) ?? 0, dow: Number(id[1]), week: Number(id[2]) });
  }
  if (days.length < 300) return null; // not the calendar we expected

  days.sort((a, b) => a.date.localeCompare(b.date));
  const totalText = /([\d,]+)\s+contributions?\s+in the last year/.exec(html.replace(/\s+/g, " "))?.[1];
  const total = totalText ? Number(totalText.replace(/,/g, "")) : days.reduce((a, d) => a + d.count, 0);
  return { total, from: days[0].date, to: days[days.length - 1].date, weeks: Math.max(...days.map((d) => d.week)) + 1, days };
}
