import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import BlurFade from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";
import { getProject, projectHref } from "@/data/projects";
import { DATA, EXPERIENCE, FEATURED, FOCUS, IDENTITY, OG_IMAGE, RESUME, SITE_URL, SKILLSETS, SOCIAL, STACK } from "@/data/site";
import { breadcrumbLd, personLd } from "@/lib/seo";

const TITLE = "About Shreekumar B - AI Engineer & Full-System Builder, Coimbatore";
const URL = `${SITE_URL}/about.html`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: IDENTITY,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: IDENTITY, url: URL, type: "profile", images: [{ url: OG_IMAGE, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: IDENTITY, images: [OG_IMAGE] },
};

export default function AboutPage() {
  const featured = FEATURED.map((s) => getProject(s)!);
  // Plain, labelled facts: the easiest thing for a search or answer engine to quote correctly
  const glance: [string, string][] = [
    ["Name", DATA.name],
    ["Role", "AI engineer and full-system builder"],
    ["Based in", DATA.location],
    ["Builds", "AI agents and products end to end: AI compliance and security, developer tooling, interview readiness, agriculture"],
    ["Approach", "Spec-driven and test-enforced, with a deterministic core and the LLM kept out of the decisions that have to be right"],
    ["Working on", FOCUS.map((f) => f.title).join(", ")],
    ["Languages", STACK[0].items.join(", ")],
    ["Find him", "GitHub: bsrikumar855-dot. LinkedIn: Shreekumar B."],
  ];
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-16">
      <JsonLd data={personLd(URL)} />
      <JsonLd data={breadcrumbLd([{ name: "Home", url: SITE_URL + "/" }, { name: "About", url: URL }])} />

      <header className="flex flex-col gap-6">
        <BlurFade inView={false}>
          <Badge variant="outline" className="border-brand/40 text-brand">About</Badge>
        </BlurFade>
        <BlurFade inView={false} delay={0.08} duration={0.8}>
          <h1 className="text-5xl font-bold tracking-tighter sm:text-7xl">
            Shreekumar <span className="font-serif font-normal italic text-brand">B</span>
          </h1>
        </BlurFade>
        <BlurFade inView={false} delay={0.16}>
          <p className="text-pretty text-xl/relaxed text-muted-foreground sm:text-2xl/relaxed">{IDENTITY}</p>
        </BlurFade>
      </header>

      <section aria-labelledby="glance" className="flex flex-col gap-4">
        <BlurFade><h2 id="glance" className="text-xs font-medium uppercase tracking-widest text-brand">At a glance</h2></BlurFade>
        <BlurFade>
          <dl className="grid gap-x-8 gap-y-4 rounded-2xl border border-border bg-card/60 p-6 sm:grid-cols-[9rem_1fr]">
            {glance.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-xs uppercase tracking-widest text-muted-foreground sm:pt-1">{k}</dt>
                <dd className="text-pretty text-base/relaxed">{v}</dd>
              </div>
            ))}
          </dl>
        </BlurFade>
      </section>

      <section className="flex flex-col gap-4">
        <BlurFade><h2 className="text-xs font-medium uppercase tracking-widest text-brand">What I build</h2></BlurFade>
        {DATA.about.map((t) => (
          <BlurFade key={t}><p className="text-pretty text-lg/relaxed text-muted-foreground">{t}</p></BlurFade>
        ))}
      </section>

      <section className="flex flex-col gap-5">
        <BlurFade><h2 className="text-xs font-medium uppercase tracking-widest text-brand">Selected projects</h2></BlurFade>
        <ul className="flex flex-col gap-4">
          {featured.map((p) => (
            <li key={p.slug}>
              <BlurFade>
                <Link href={projectHref(p.slug)} className="font-semibold underline-offset-4 hover:text-brand hover:underline">{p.title}</Link>
                <span className="text-muted-foreground">: {p.summary}</span>
              </BlurFade>
            </li>
          ))}
        </ul>
        <p>
          <Link href="/#projects" className="text-sm font-medium text-brand underline-offset-4 hover:underline">See the featured projects on the home page</Link>
        </p>
      </section>

      <section className="flex flex-col gap-5">
        <BlurFade><h2 className="text-xs font-medium uppercase tracking-widest text-brand">Skills</h2></BlurFade>
        <ul className="flex flex-col gap-4">
          {SKILLSETS.map((k) => (
            <li key={k.slug}>
              <BlurFade>
                <a href={k.links[k.links.length - 1].href} target="_blank" rel="noopener noreferrer" className="font-semibold underline-offset-4 hover:text-brand hover:underline">{k.name}</a>
                <span className="text-muted-foreground">: {k.tagline} {k.what}</span>
              </BlurFade>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <BlurFade><h2 className="text-xs font-medium uppercase tracking-widest text-brand">Experience</h2></BlurFade>
        <ul className="flex flex-col gap-3">
          {EXPERIENCE.map((x) => (
            <li key={x.company}>
              <BlurFade>
                <span className="font-semibold">{x.role}</span>
                <span className="text-muted-foreground">, {x.company}{x.kind ? ` (${x.kind.toLowerCase()})` : ""}{x.current ? ", current" : ""}.</span>
              </BlurFade>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <BlurFade><h2 className="text-xs font-medium uppercase tracking-widest text-brand">Education</h2></BlurFade>
        <BlurFade>
          <p className="text-pretty text-lg/relaxed text-muted-foreground">
            {DATA.education[0].degree} ({DATA.education[0].end.toLowerCase()}), CGPA {DATA.education[0].cgpa}, {DATA.education[0].school}, Coimbatore. Team Lead, Team Ragnarok.
          </p>
        </BlurFade>
      </section>

      {/* TODO(shreekumar): the résumé mentions Minchal (HackXelerate 26' finalist) and "Semifinalist, International Hackathon Farway, Delhi". Minchal has no project page and Farway is not on the site; confirm before publishing either as a section. */}

      <section className="flex flex-col gap-4">
        <BlurFade><h2 className="text-xs font-medium uppercase tracking-widest text-brand">Links</h2></BlurFade>
        <BlurFade>
          <ul className="flex flex-col gap-2 text-lg">
            {[
              ["GitHub: bsrikumar855-dot", SOCIAL.github],
              ["LinkedIn: Shreekumar B", SOCIAL.linkedin],
              ["npm: @shreekumar007/driftcheck", SOCIAL.npm],
              ["Résumé (PDF)", RESUME],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-brand hover:underline">{label}</a>
              </li>
            ))}
          </ul>
        </BlurFade>
      </section>

    </main>
  );
}
