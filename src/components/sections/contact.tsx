import { ArrowUpRight } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { SOCIAL } from "@/data/site";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24">
      <BlurFade>
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-border bg-card/60 p-10 backdrop-blur sm:p-16">
          <div className="absolute inset-x-0 top-0 h-2/3">
            <FlickeringGrid
              className="size-full"
              squareSize={2}
              gridGap={3}
              style={{ maskImage: "linear-gradient(to bottom, black, transparent)", WebkitMaskImage: "linear-gradient(to bottom, black, transparent)" }}
            />
          </div>
          <div className="relative flex flex-col items-center gap-5 text-center">
            <h2 className="text-balance text-3xl font-bold tracking-tighter sm:text-5xl">
              Have something <span className="font-serif font-normal italic text-brand">hard</span> to build?
            </h2>
            <p className="max-w-lg text-balance text-muted-foreground">Connect on LinkedIn, or send an email.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={SOCIAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow-[0_10px_30px_-10px_var(--brand)] transition-all duration-300 hover:-translate-y-0.5"
              >
                Connect on LinkedIn
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </a>
              <a href={SOCIAL.email} className="inline-flex h-11 items-center rounded-full border border-border bg-background/60 px-6 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/50">
                Email me
              </a>
            </div>
          </div>
          <BorderBeam size={160} duration={10} />
        </div>
      </BlurFade>
    </section>
  );
}
