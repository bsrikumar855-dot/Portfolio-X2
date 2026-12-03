import BlurFade from "@/components/magicui/blur-fade";
import { Marquee } from "@/components/magicui/marquee";
import { DATA } from "@/data/site";

function Chip({ name }: { name: string }) {
  return (
    <span className="inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card/70 px-4 text-sm font-medium backdrop-blur transition-colors duration-300 hover:border-brand/50 hover:text-brand">
      <span className="size-1.5 rounded-full bg-brand" aria-hidden />
      {name}
    </span>
  );
}

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24">
      <div className="flex flex-col gap-y-5">
        <BlurFade className="mx-auto w-full max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight">Stack</h2>
        </BlurFade>
        <BlurFade delay={0.08} className="flex flex-col gap-3">
          <Marquee duration="45s">
            {DATA.skills.row1.map((s) => <Chip key={s} name={s} />)}
          </Marquee>
          <Marquee reverse duration="50s">
            {DATA.skills.row2.map((s) => <Chip key={s} name={s} />)}
          </Marquee>
        </BlurFade>
      </div>
    </section>
  );
}
