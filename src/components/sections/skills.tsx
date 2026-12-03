import { ArrowUpRight } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import { SectionHeading } from "@/components/section-heading";
import { SpotlightCard } from "@/components/spotlight-card";
import { Badge } from "@/components/ui/badge";
import { stackIcon } from "@/components/sections/stack-icons";
import { FOCUS, SKILLSETS, STACK, type Skillset } from "@/data/site";

function SkillCard({ skill }: { skill: Skillset }) {
  return (
    <SpotlightCard className="h-full hover:translate-y-0">
      <article className="flex h-full flex-col gap-4 p-5 sm:p-6">
        <header className="flex flex-col gap-1">
          <h3 className="text-2xl font-bold tracking-tighter">{skill.name}</h3>
          <p className="font-serif text-base italic text-brand">{skill.tagline}</p>
        </header>

        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{skill.what}</p>

        <div className="flex flex-col gap-2">
          <h4 className="text-[11px] font-medium uppercase tracking-widest text-foreground">{skill.stepsTitle}</h4>
          <ol className="flex flex-col divide-y divide-border/60 rounded-xl border border-border/70 bg-background/40">
            {skill.steps.map((s, i) => (
              <li key={s.name} className="flex items-baseline gap-3 px-3 py-1.5 text-sm">
                <span className="w-4 shrink-0 font-mono text-[11px] text-brand">{i + 1}</span>
                <span className="shrink-0 font-semibold">{s.name}</span>
                <span className="min-w-0 text-pretty text-xs leading-snug text-muted-foreground">{s.note}</span>
              </li>
            ))}
          </ol>
        </div>

        <dl className="grid grid-cols-3 gap-3 border-t border-border pt-4">
          {skill.proof.map((m) => (
            <div key={m.label} className="flex flex-col">
              <dd className="text-lg font-bold leading-tight tracking-tight">{m.value}</dd>
              <dt className="text-[11px] leading-snug text-muted-foreground">{m.label}</dt>
            </div>
          ))}
        </dl>

        <p className="text-pretty text-xs leading-relaxed text-muted-foreground">{skill.limit}</p>

        <div className="mt-auto flex flex-wrap items-center gap-1.5">
          {skill.tags.map((t) => (
            <Badge key={t} variant="outline" className="h-6 px-2 text-[11px] font-medium">
              {t}
            </Badge>
          ))}
          {skill.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-6 items-center gap-0.5 rounded-full border border-border bg-background/60 px-2.5 text-[11px] font-medium transition-colors hover:border-brand/60 hover:text-brand"
            >
              {l.label}
              <ArrowUpRight className="size-3" aria-hidden />
            </a>
          ))}
        </div>
      </article>
    </SpotlightCard>
  );
}

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24">
      <div className="flex flex-col gap-y-8">
        <SectionHeading
          label="Skills"
          title="Skills I've built"
          lead="Two open-source Claude Code skills: one plans and ships a whole project, the other stops an agent cheating its way to a green build."
        />
        <ul className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 lg:grid-cols-2">
          {SKILLSETS.map((k, i) => (
            <li key={k.slug} className="h-full">
              <BlurFade delay={i * 0.08} className="h-full">
                <SkillCard skill={k} />
              </BlurFade>
            </li>
          ))}
        </ul>
        <Focus />
      </div>
    </section>
  );
}

function FocusCard({ area, index }: { area: (typeof FOCUS)[number]; index: number }) {
  return (
    <SpotlightCard className="h-full hover:translate-y-0">
      <article className="flex h-full flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs text-brand">{String(index + 1).padStart(2, "0")}</span>
          <Badge variant="outline" className="h-6 px-2 text-[11px] font-medium">
            {area.status}
          </Badge>
        </div>
        <h4 className="text-lg font-bold tracking-tight">{area.title}</h4>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{area.what}</p>
        <ul className="flex flex-col gap-1.5 text-xs leading-snug text-muted-foreground">
          {area.how.map((h) => (
            <li key={h} className="flex gap-2">
              <span className="mt-1.5 size-1 shrink-0 rounded-full bg-brand" aria-hidden />
              <span className="text-pretty">{h}</span>
            </li>
          ))}
        </ul>
        <p className="mt-auto border-t border-border pt-3 text-xs leading-snug">
          <span className="font-medium text-foreground">In my work: </span>
          <span className="text-muted-foreground">{area.seenIn}</span>
        </p>
      </article>
    </SpotlightCard>
  );
}

function Focus() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-4">
      <BlurFade>
        <div className="flex flex-col gap-1">
          <h3 className="text-xs font-medium uppercase tracking-widest text-foreground">What I&apos;m working on now</h3>
          <p className="text-sm text-muted-foreground">Where the two skills above are heading: orchestrating several agents, and engineering the loops and graphs they run in.</p>
        </div>
      </BlurFade>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {FOCUS.map((a, i) => (
          <li key={a.slug} className="h-full">
            <BlurFade delay={i * 0.07} className="h-full">
              <FocusCard area={a} index={i} />
            </BlurFade>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Stack() {
  return (
    <section id="stack" className="scroll-mt-24">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-y-5">
        <BlurFade>
          <h2 className="text-2xl font-bold tracking-tight">Stack</h2>
        </BlurFade>
        <BlurFade delay={0.06}>
          <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card/40">
            {STACK.map((g, i) => (
              <div key={g.name} className="grid sm:grid-cols-[12rem_1fr]">
                <div className="flex items-baseline gap-3 px-4 pt-4 text-sm font-medium sm:border-r sm:border-dashed sm:border-border sm:py-4">
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  {g.name}
                </div>
                <ul className="flex flex-wrap gap-2 px-4 pb-4 pt-3 sm:py-4">
                  {g.items.map((item) => {
                    const icon = stackIcon(item);
                    return (
                      <li key={item} className="inline-flex h-7 items-center gap-1.5 rounded-full border border-border bg-background/60 px-3 font-mono text-xs transition-colors hover:border-brand/50 hover:text-brand">
                        {icon && (
                          <svg viewBox="0 0 24 24" aria-hidden className="size-3.5 flex-none fill-current text-muted-foreground">
                            <path d={icon.path} />
                          </svg>
                        )}
                        {item}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
