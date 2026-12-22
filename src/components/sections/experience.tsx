import { BriefcaseBusiness } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import { EXPERIENCE, type Experience as Role } from "@/data/site";
import { cn } from "@/lib/utils";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const label = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
};

/** "2 mos", "1 yr 3 mos": from the start month to now (this page is regenerated regularly, so it stays current). */
function duration(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  const now = new Date();
  const months = Math.max(1, (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m) + 1);
  const yrs = Math.floor(months / 12);
  const mos = months % 12;
  return [yrs ? `${yrs} yr${yrs > 1 ? "s" : ""}` : "", mos ? `${mos} mo${mos > 1 ? "s" : ""}` : ""].filter(Boolean).join(" ");
}

function Pill({ children, strong }: { children: React.ReactNode; strong?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center rounded-full border px-2.5 text-[11px] font-medium",
        strong ? "border-brand/40 bg-brand/10 text-foreground" : "border-border bg-background/60 text-muted-foreground",
      )}
    >
      {children}
    </span>
  );
}

function Card({ x }: { x: Role }) {
  // The running time only makes sense for a role that is still going
  const pills = [x.current && "Current", x.kind, x.mode, x.current && x.start && duration(x.start), ...(x.tags ?? [])].filter(Boolean) as string[];
  return (
    <article className="group flex min-h-[7rem] items-center rounded-2xl border border-border bg-card/70 p-5 transition-colors duration-300 hover:border-brand/40">
      <div className="flex w-full items-center gap-4">
        <span className="flex size-11 flex-none items-center justify-center rounded-xl border border-border bg-background text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
          <BriefcaseBusiness className="size-5" aria-hidden />
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <div className="min-w-0">
              <h3 className="text-base font-semibold leading-snug tracking-tight">{x.role}</h3>
              <p className="text-sm text-muted-foreground">{x.company}</p>
            </div>
            {x.start && (
              <p className="flex-none text-xs tabular-nums text-muted-foreground sm:text-right">
                {x.current ? `${label(x.start)} – Present` : label(x.start)}
              </p>
            )}
          </div>
          {x.points && (
            <ul className="flex flex-col gap-1.5">
              {x.points.map((t) => (
                <li key={t} className="flex gap-2.5 text-pretty text-sm text-muted-foreground">
                  <span className="mt-2 size-1 flex-none rounded-full bg-brand" aria-hidden />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          )}
          {x.href && (
            <a href={x.href} target="_blank" rel="noopener noreferrer" className="w-fit text-sm font-medium text-brand underline-offset-4 hover:underline">
              See the pull request
            </a>
          )}
          {pills.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {pills.map((p, i) => (
                <Pill key={p} strong={p === "Current" && i === 0}>
                  {p === "Current" && <span className="mr-1.5 size-1.5 rounded-full bg-brand" aria-hidden />}
                  {p}
                </Pill>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24">
      <div className="mx-auto flex max-w-3xl flex-col gap-y-5">
        <BlurFade>
          <h2 className="text-2xl font-bold tracking-tight">Experience</h2>
        </BlurFade>
        {/* A timeline: a rail down the left with a dot per role, and an identical card for each */}
        <ol className="relative flex flex-col gap-4 sm:pl-9 sm:before:absolute sm:before:bottom-6 sm:before:left-[6px] sm:before:top-6 sm:before:w-px sm:before:bg-gradient-to-b sm:before:from-border sm:before:via-border sm:before:to-transparent">
          {EXPERIENCE.map((x, i) => (
            <li key={x.company} className="relative">
              <span
                aria-hidden
                className={cn(
                  "absolute -left-9 top-1/2 hidden size-3.5 -translate-y-1/2 rounded-full border-2 border-background sm:block",
                  x.current ? "bg-brand shadow-[0_0_0_4px_color-mix(in_oklab,var(--brand)_16%,transparent)]" : "bg-border",
                )}
              />
              <BlurFade delay={Math.min(i, 4) * 0.06}>
                <Card x={x} />
              </BlurFade>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
