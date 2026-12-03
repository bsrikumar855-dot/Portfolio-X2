import BlurFade from "@/components/magicui/blur-fade";
import { SectionHeading } from "@/components/section-heading";
import { FAQ } from "@/data/site";

/** Visible answer-first Q&As. Matching FAQPage JSON-LD is emitted by the page. */
export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24">
      <div className="flex flex-col gap-y-10">
        <SectionHeading label="FAQ" title="Quick answers" />
        <dl className="mx-auto grid w-full max-w-5xl gap-4 md:grid-cols-2">
          {FAQ.map((item, i) => (
            <BlurFade key={item.q} delay={(i % 2) * 0.06}>
              <div className="h-full rounded-2xl border border-border bg-card/60 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-brand/40">
                <dt className="font-semibold leading-snug">{item.q}</dt>
                <dd className="mt-2 text-pretty text-sm/relaxed text-muted-foreground">{item.a}</dd>
              </div>
            </BlurFade>
          ))}
        </dl>
      </div>
    </section>
  );
}
