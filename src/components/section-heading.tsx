import BlurFade from "@/components/magicui/blur-fade";

export function SectionHeading({ id, label, title, lead }: { id?: string; label: string; title: string; lead?: string }) {
  return (
    <div id={id} className="flex flex-col items-center gap-y-4">
      <BlurFade className="flex w-full items-center">
        <div className="h-px flex-1 bg-linear-to-r from-transparent via-border to-border" />
        <div className="z-10 rounded-full border border-brand/30 bg-card/80 px-4 py-1 backdrop-blur">
          <span className="text-sm font-medium tracking-wide text-brand">{label}</span>
        </div>
        <div className="h-px flex-1 bg-linear-to-l from-transparent via-border to-border" />
      </BlurFade>
      <BlurFade delay={0.06} className="flex flex-col items-center gap-y-3">
        <h2 className="text-balance text-center text-3xl font-bold tracking-tighter sm:text-5xl">{title}</h2>
        {lead && <p className="max-w-2xl text-balance text-center text-muted-foreground md:text-lg/relaxed">{lead}</p>}
      </BlurFade>
    </div>
  );
}
