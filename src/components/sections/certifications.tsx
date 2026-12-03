import { Award, ArrowUpRight } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import { CERTIFICATIONS, CERTIFICATIONS_URL } from "@/data/site";

export function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-24">
      <div className="mx-auto flex max-w-3xl flex-col gap-y-5">
        <BlurFade>
          <h2 className="text-2xl font-bold tracking-tight">Certifications</h2>
        </BlurFade>
        <ul className="flex flex-col gap-4">
          {CERTIFICATIONS.map((c, i) => {
            const body = (
              <div className="flex items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-4">
                  <span className="flex size-11 flex-none items-center justify-center rounded-full border border-border bg-card text-brand ring-2 ring-border">
                    <Award className="size-5" aria-hidden />
                  </span>
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <h3 className="font-semibold leading-tight">{c.title}</h3>
                    <p className="text-sm text-muted-foreground">{c.issuer}</p>
                  </div>
                </div>
                <span className="flex-none text-xs tabular-nums text-muted-foreground">{c.issued}</span>
              </div>
            );
            return (
              <li key={c.title}>
                <BlurFade delay={Math.min(i, 5) * 0.04}>
                  {c.href ? (
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="block rounded-xl transition-colors hover:text-brand">
                      {body}
                    </a>
                  ) : (
                    body
                  )}
                </BlurFade>
              </li>
            );
          })}
        </ul>
        <BlurFade delay={0.1}>
          <a href={CERTIFICATIONS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline">
            All certifications on LinkedIn
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        </BlurFade>
      </div>
    </section>
  );
}
