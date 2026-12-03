import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/site";

export function About() {
  return (
    <section id="about" className="scroll-mt-24">
      <div className="mx-auto flex max-w-3xl flex-col gap-y-5">
        <BlurFade>
          <h2 className="text-2xl font-bold tracking-tight">About</h2>
        </BlurFade>
        {DATA.about.map((p, i) => (
          <BlurFade key={p} delay={0.05 * (i + 1)}>
            <p className="text-pretty text-lg/relaxed text-muted-foreground">{p}</p>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
