import { ArrowDownRight, Download } from "lucide-react";
import Link from "next/link";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { BorderBeam } from "@/components/magicui/border-beam";
import BlurFade from "@/components/magicui/blur-fade";
import { WordRotate } from "@/components/magicui/word-rotate";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Icons } from "@/components/icons";
import { DATA, RESUME, SOCIAL } from "@/data/site";

const btn =
  "group inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-all duration-300 ease-out hover:-translate-y-0.5";

export function Hero() {
  return (
    <section id="hero" className="relative">
      <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[34rem] w-screen -translate-x-1/2 overflow-hidden">
        <FlickeringGrid
          className="size-full"
          squareSize={3}
          gridGap={5}
          maxOpacity={0.35}
          flickerChance={0.18}
          style={{
            maskImage: "radial-gradient(60% 70% at 50% 35%, black, transparent)",
            WebkitMaskImage: "radial-gradient(60% 70% at 50% 35%, black, transparent)",
          }}
        />
      </div>
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-8 text-center">
        <BlurFade inView={false} delay={0.05}>
          <div className="relative rounded-full">
            <Avatar className="size-28 border-2 border-background shadow-xl ring-4 ring-border md:size-36">
              <AvatarImage alt={DATA.name} src={DATA.avatarUrl} className="origin-[50%_26%] scale-[1.55] object-cover" />
              <AvatarFallback>{DATA.initials}</AvatarFallback>
            </Avatar>
            <BorderBeam size={60} duration={6} />
          </div>
        </BlurFade>

        <div className="flex flex-col items-center gap-4">
          <BlurFade inView={false} delay={0.12}>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Hi, I&apos;m
            </p>
          </BlurFade>
          <BlurFade inView={false} delay={0.18} duration={0.8}>
            <h1 className="bg-[linear-gradient(110deg,var(--foreground)_35%,var(--brand)_50%,var(--foreground)_65%)] bg-[length:250%_100%] bg-clip-text text-5xl font-bold tracking-tighter text-transparent [animation:shimmer_7s_linear_infinite] sm:text-7xl md:text-8xl">
              Shreekumar <span className="inline-block pr-[0.14em] font-serif font-normal italic">B</span>
            </h1>
          </BlurFade>
          <BlurFade inView={false} delay={0.28}>
            <p className="flex items-center justify-center gap-2 text-xl font-medium sm:text-2xl">
              <WordRotate words={DATA.roles} className="text-brand" />
              <span className="text-muted-foreground">· {DATA.location.split(",")[0]}</span>
            </p>
          </BlurFade>
          <BlurFade inView={false} delay={0.36}>
            <p className="max-w-2xl text-balance text-muted-foreground md:text-lg/relaxed">{DATA.description}</p>
          </BlurFade>
        </div>

        <BlurFade inView={false} delay={0.46} className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/#projects" className={`${btn} bg-primary text-primary-foreground shadow-[0_10px_30px_-10px_var(--brand)] hover:shadow-[0_14px_36px_-8px_var(--brand)]`}>
            View projects
            <ArrowDownRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden />
          </Link>
          <a href={RESUME} target="_blank" rel="noopener noreferrer" className={`${btn} border border-border bg-card/60 backdrop-blur hover:border-brand/50`}>
            <Download className="size-4" aria-hidden />
            Résumé
          </a>
          <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer" className={`${btn} border border-border bg-card/60 backdrop-blur hover:border-brand/50`}>
            <Icons.github className="size-4" />
            GitHub
          </a>
        </BlurFade>
      </div>
    </section>
  );
}
