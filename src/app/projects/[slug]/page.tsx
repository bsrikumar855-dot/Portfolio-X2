import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtFrame } from "@/components/art-frame";
import { JsonLd } from "@/components/json-ld";
import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { ProjectMedia } from "@/components/project-media";
import { Badge } from "@/components/ui/badge";
import { PROJECTS, getProject, projectArt, projectHref } from "@/data/projects";
import { DATA, SITE_URL, SOCIAL } from "@/data/site";
import { breadcrumbLd, ogImageFor, projectLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const title = `${p.title} · Shreekumar B`;
  const url = `${SITE_URL}${projectHref(slug)}`;
  const image = ogImageFor("project", slug);
  return {
    title: { absolute: title },
    description: p.summary,
    authors: [{ name: DATA.name, url: SITE_URL + "/" }],
    alternates: { canonical: url },
    openGraph: { title, description: p.summary, url, type: "article", authors: [DATA.name], tags: p.tech, images: [{ url: image, width: 1200, height: 630, alt: p.title }] },
    twitter: { card: "summary_large_image", title, description: p.summary, images: [image] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const i = PROJECTS.findIndex((x) => x.slug === slug);
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const related = p.related.map((s) => getProject(s)!).filter(Boolean);
  const meta = [
    ["Role", p.role],
    ["Team", p.team],
    ["Status", p.status],
    ["Category", p.cat],
  ].filter(([, v]) => v) as [string, string][];

  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-14">
      <JsonLd data={projectLd(p)} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: SITE_URL + "/" },
          { name: "Projects", url: SITE_URL + "/projects" },
          { name: p.title, url: `${SITE_URL}${projectHref(slug)}` },
        ])}
      />

      <header className="flex flex-col gap-6">
        <BlurFade inView={false}>
          <Link href="/projects" className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-brand">
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden />
            All projects
          </Link>
        </BlurFade>
        <BlurFade inView={false} delay={0.06}>
          <Badge variant="outline" className="border-brand/40 text-brand">{p.cat}</Badge>
        </BlurFade>
        <BlurFade inView={false} delay={0.1} duration={0.8}>
          <h1 className="text-balance text-5xl font-bold tracking-tighter sm:text-7xl">{p.title}</h1>
        </BlurFade>
        <BlurFade inView={false} delay={0.16}>
          <p className="max-w-2xl text-pretty text-lg/relaxed text-muted-foreground sm:text-xl/relaxed">{p.summary}</p>
        </BlurFade>
        <BlurFade inView={false} delay={0.2}>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-4 border-y border-border py-5 sm:grid-cols-4">
            {meta.map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1">
                <dt className="text-xs uppercase tracking-widest text-muted-foreground">{k}</dt>
                <dd className="text-sm font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </BlurFade>
        <BlurFade inView={false} delay={0.24} className="flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <Badge key={t} variant="outline" className="h-7 px-3 text-xs font-medium">{t}</Badge>
          ))}
        </BlurFade>
        <BlurFade inView={false} delay={0.28} className="flex flex-wrap gap-3">
          {p.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="group inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-0.5">
              {l.label}
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </a>
          ))}
          <a href={`${SOCIAL.email}?subject=About%20${encodeURIComponent(p.title)}`} className="inline-flex h-10 items-center rounded-full border border-border px-5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/50">
            Ask about this
          </a>
        </BlurFade>
      </header>

      <BlurFade inView={false} delay={0.32}>
        {p.video ? (
          <ProjectMedia video={p.video} title={p.title} />
        ) : (
          <div className="overflow-hidden rounded-2xl border border-border">
            <ArtFrame wide={p.artWide} src={projectArt(p).replace("-base", "-hover")} alt={`${p.title} illustration`} lazy={false} />
          </div>
        )}
      </BlurFade>

      {p.principle && (
        <BlurFade>
          <blockquote className="border-l-2 border-brand pl-6 font-serif text-2xl italic leading-snug text-balance sm:text-3xl">{p.principle}</blockquote>
        </BlurFade>
      )}

      {p.metrics.length > 0 && (
        <BlurFade className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {p.metrics.map((m) => (
            <div key={m.label} className="rounded-2xl border border-border bg-card/60 p-6">
              <div className="text-5xl font-bold tracking-tighter text-brand">{m.value}</div>
              <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{m.label}</div>
            </div>
          ))}
        </BlurFade>
      )}

      <div className="flex flex-col gap-12">
        {p.sections.map((s) => (
          <BlurFade key={s.title}>
            <section className="grid gap-4 border-t border-border pt-8 md:grid-cols-[10rem_1fr] md:gap-10">
              <h2 className="text-xs font-medium uppercase tracking-widest text-brand">{s.title}</h2>
              <div className="flex max-w-2xl flex-col gap-4">
                {s.paragraphs?.map((t) => (
                  <p key={t} className="text-pretty text-lg/relaxed text-muted-foreground">{t}</p>
                ))}
                {s.bullets && (
                  <ul className="flex flex-col gap-3">
                    {s.bullets.map((t) => (
                      <li key={t} className="flex gap-3 text-pretty text-muted-foreground">
                        <span className="mt-2.5 size-1.5 flex-none rounded-full bg-brand" aria-hidden />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {s.diagram && (
                  <figure className="rounded-2xl border border-border bg-card/60 p-5">
                    <figcaption className="mb-4 text-sm font-semibold">{s.diagram.caption}</figcaption>
                    <ol className="flex flex-col gap-3">
                      {s.diagram.steps.map((st, n) => (
                        <li key={st.name} className="flex gap-4">
                          <span className="flex size-7 flex-none items-center justify-center rounded-full border border-border text-xs tabular-nums text-muted-foreground">{n + 1}</span>
                          <div>
                            <div className="flex items-center gap-2 font-medium">
                              {st.name}
                              {st.kind === "llm" && <Badge variant="outline" className="h-5 px-2 text-[10px]">Model</Badge>}
                              {st.kind === "core" && <Badge className="h-5 px-2 text-[10px]">Code</Badge>}
                            </div>
                            <p className="text-sm text-muted-foreground">{st.note}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </figure>
                )}
              </div>
            </section>
          </BlurFade>
        ))}
      </div>

      <BlurFade>
        <Link href={projectHref(next.slug)} className="group flex items-center justify-between gap-6 rounded-3xl border border-border bg-card/60 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-brand/50">
          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Next project</div>
            <div className="mt-2 text-3xl font-bold tracking-tighter sm:text-5xl">{next.title}</div>
            <div className="mt-1 text-sm text-muted-foreground">{next.cat}</div>
          </div>
          <ArrowRight className="size-8 flex-none text-brand transition-transform duration-300 group-hover:translate-x-2" aria-hidden />
        </Link>
      </BlurFade>

      <section aria-labelledby="related" className="flex flex-col gap-5">
        <h2 id="related" className="text-xl font-bold tracking-tight">Related projects</h2>
        <ul className="grid gap-4 sm:grid-cols-3">
          {related.map((r) => (
            <li key={r.slug}><ProjectCard project={r} /></li>
          ))}
        </ul>
      </section>

      <p className="text-center text-sm text-muted-foreground">
        By <Link href="/about.html" className="font-medium text-foreground underline-offset-4 hover:text-brand hover:underline">{DATA.name}</Link>
      </p>
    </main>
  );
}
