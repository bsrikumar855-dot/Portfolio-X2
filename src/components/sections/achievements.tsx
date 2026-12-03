import { Trophy } from "lucide-react";
import Link from "next/link";
import BlurFade from "@/components/magicui/blur-fade";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/site";

export function Achievements() {
  return (
    <section id="wins" className="scroll-mt-24">
      <div className="flex flex-col gap-y-10">
        <SectionHeading label="Wins" title="Ranks, wins and finals" lead="Stated as they happened." />
        <ol className="relative mx-auto w-full max-w-3xl space-y-8 before:absolute before:bottom-2 before:left-5 before:top-2 before:w-px before:bg-linear-to-b before:from-brand/60 before:via-border before:to-transparent">
          {DATA.achievements.map((a, i) => (
            <li key={a.title} className="relative pl-16">
              <span className="absolute left-0 top-0 flex size-10 items-center justify-center rounded-full border border-border bg-card text-brand ring-4 ring-background">
                <Trophy className="size-4" aria-hidden />
              </span>
              <BlurFade delay={i * 0.06}>
                <div className="flex flex-col gap-2">
                  <Badge className="w-fit bg-brand/15 text-brand hover:bg-brand/20">{a.win}</Badge>
                  <h3 className="text-lg font-semibold leading-tight">{a.title}</h3>
                  <p className="text-pretty text-muted-foreground">{a.description}</p>
                  {"href" in a && a.href && (
                    <Link href={a.href} className="w-fit text-sm font-medium text-brand underline-offset-4 hover:underline">
                      Read the case study
                    </Link>
                  )}
                </div>
              </BlurFade>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
