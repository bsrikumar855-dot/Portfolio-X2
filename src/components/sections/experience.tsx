import { BriefcaseBusiness } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";
import { EXPERIENCE, type Experience as Role } from "@/data/site";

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

function Entry({ x }: { x: Role }) {
  return (
    <div className="flex flex-col gap-3 py-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold leading-tight tracking-tight">{x.company}</h3>
        {x.mode && (
          <span className="inline-flex flex-none items-center gap-1.5 text-xs text-muted-foreground">
            {x.mode}
            {x.current && <span className="size-1.5 rounded-full bg-brand" title="Current" aria-label="Current" />}
          </span>
        )}
      </div>
      <div className="flex items-start gap-3">
        <span className="flex size-8 flex-none items-center justify-center rounded-md border border-border bg-card text-muted-foreground">
          <BriefcaseBusiness className="size-4" aria-hidden />
        </span>
        <div className="flex min-w-0 flex-col gap-1">
          <p className="font-semibold leading-tight">
            {x.role}
            {x.kind && <span className="ml-2 align-middle text-xs font-normal text-muted-foreground">{x.kind}</span>}
          </p>
          {x.start && (
            <p className="flex flex-wrap items-center gap-x-3 text-sm tabular-nums text-muted-foreground">
              <span>{label(x.start)} – {x.current ? "Present" : ""}</span>
              <span className="h-3.5 w-px bg-border" aria-hidden />
              <span>{duration(x.start)}</span>
            </p>
          )}
          {x.tags && (
            <div className="mt-1 flex flex-wrap gap-1.5">
              {x.tags.map((t) => (
                <Badge key={t} variant="outline" className="h-6 px-2 text-[11px] font-medium">
                  {t}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24">
      <div className="mx-auto flex max-w-3xl flex-col gap-y-2">
        <BlurFade>
          <h2 className="text-2xl font-bold tracking-tight">Experience</h2>
        </BlurFade>
        <ul className="flex flex-col divide-y divide-border">
          {EXPERIENCE.map((x, i) => (
            <li key={x.company}>
              <BlurFade delay={Math.min(i, 4) * 0.05}>
                <Entry x={x} />
              </BlurFade>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
