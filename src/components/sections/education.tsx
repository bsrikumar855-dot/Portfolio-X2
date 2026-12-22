import { GraduationCap } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/site";

export function Education() {
  return (
    <section id="education" className="scroll-mt-24">
      <div className="mx-auto flex max-w-3xl flex-col gap-y-5">
        <BlurFade>
          <h2 className="text-2xl font-bold tracking-tight">Education</h2>
        </BlurFade>
        {DATA.education.map((e) => (
          <BlurFade key={e.school} delay={0.06}>
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-4">
                <span className="flex size-11 flex-none items-center justify-center rounded-full border border-border bg-card text-brand ring-2 ring-border">
                  <GraduationCap className="size-5" aria-hidden />
                </span>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <h3 className="font-semibold leading-tight">{e.school}</h3>
                  <p className="text-sm text-muted-foreground">
                    {e.degree}
                    {e.cgpa && <span className="text-foreground/80"> · CGPA {e.cgpa}</span>}
                  </p>
                  <p className="text-sm text-muted-foreground">Team Lead, Team Ragnarok</p>
                </div>
              </div>
              <span className="flex-none text-xs tabular-nums text-muted-foreground">{e.end}</span>
            </div>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
