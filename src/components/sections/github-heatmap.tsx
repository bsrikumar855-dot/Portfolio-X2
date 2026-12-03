import BlurFade from "@/components/magicui/blur-fade";
import { GITHUB_USER, SOCIAL } from "@/data/site";
import { getContributions, type Day } from "@/lib/github-contributions";

const CELL = 11;
const GAP = 3;
const LEFT = 30; // room for the weekday labels
const TOP = 18; // room for the month labels

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LEVEL_FILL = [
  "color-mix(in oklab, var(--foreground) 7%, transparent)",
  "color-mix(in oklab, var(--foreground) 24%, transparent)",
  "color-mix(in oklab, var(--foreground) 42%, transparent)",
  "color-mix(in oklab, var(--foreground) 64%, transparent)",
  "color-mix(in oklab, var(--foreground) 88%, transparent)",
];

const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", { timeZone: "UTC", ...opts });

/** GitHub contribution calendar for the last year, drawn as an SVG from GitHub's public data. */
export async function GithubHeatmap() {
  const data = await getContributions();
  if (!data) return null;

  const width = LEFT + data.weeks * (CELL + GAP);
  const height = TOP + 7 * (CELL + GAP);

  // A month label above the first full week of each month
  const labels: { x: number; text: string }[] = [];
  let lastMonth = -1;
  for (const d of data.days) {
    if (d.dow !== 0) continue;
    const month = Number(d.date.slice(5, 7)) - 1;
    if (month !== lastMonth) {
      lastMonth = month;
      if (d.week < data.weeks - 2) labels.push({ x: LEFT + d.week * (CELL + GAP), text: MONTHS[month] });
    }
  }

  // A short first month would run into the next label: drop it
  const shown = labels.filter((l, i) => !labels[i + 1] || labels[i + 1].x - l.x >= 34);

  const title = (d: Day) => `${d.count === 0 ? "No" : d.count} contribution${d.count === 1 ? "" : "s"} on ${fmt(d.date, { month: "short", day: "numeric", year: "numeric" })}`;

  return (
    <section id="github" className="scroll-mt-24">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4">
        <BlurFade>
          <h2 className="text-2xl font-bold tracking-tight">GitHub activity</h2>
        </BlurFade>
        <BlurFade delay={0.08}>
          <figure className="rounded-2xl border border-border bg-card/70 p-4 sm:p-5">
            <div className="overflow-x-auto">
              <svg
                role="img"
                aria-label={`${data.total} GitHub contributions between ${fmt(data.from, { month: "long", day: "numeric", year: "numeric" })} and ${fmt(data.to, { month: "long", day: "numeric", year: "numeric" })}`}
                viewBox={`0 0 ${width} ${height}`}
                width={width}
                height={height}
                className="block min-w-[720px] w-full"
                style={{ height: "auto" }}
              >
                {shown.map((l) => (
                  <text key={l.x} x={l.x} y={11} fontSize={10} fill="var(--muted-foreground)">
                    {l.text}
                  </text>
                ))}
                {[1, 3, 5].map((dow) => (
                  <text key={dow} x={0} y={TOP + dow * (CELL + GAP) + CELL - 1} fontSize={9} fill="var(--muted-foreground)">
                    {["", "Mon", "", "Wed", "", "Fri", ""][dow]}
                  </text>
                ))}
                {data.days.map((d) => (
                  <rect key={d.date} x={LEFT + d.week * (CELL + GAP)} y={TOP + d.dow * (CELL + GAP)} width={CELL} height={CELL} rx={2.5} fill={LEVEL_FILL[d.level]}>
                    <title>{title(d)}</title>
                  </rect>
                ))}
              </svg>
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-muted-foreground">
              <span>
                <span className="font-medium text-foreground">{data.total.toLocaleString("en-US")} contributions</span>, {fmt(data.from, { month: "short", day: "numeric", year: "numeric" })} to {fmt(data.to, { month: "short", day: "numeric", year: "numeric" })}. Source:{" "}
                <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground">
                  GitHub
                </a>{" "}
                (@{GITHUB_USER}).
              </span>
              <span className="inline-flex items-center gap-1.5" aria-hidden>
                Less
                {LEVEL_FILL.map((f, i) => (
                  <i key={i} className="size-2.5 rounded-[3px]" style={{ background: f }} />
                ))}
                More
              </span>
            </figcaption>
          </figure>
        </BlurFade>
      </div>
    </section>
  );
}
