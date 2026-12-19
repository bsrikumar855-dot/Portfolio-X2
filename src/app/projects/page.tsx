import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { Badge } from "@/components/ui/badge";
import { PROJECTS } from "@/data/projects";
import { DATA, OG_IMAGE, SITE_URL } from "@/data/site";
import { breadcrumbLd, projectsHubLd } from "@/lib/seo";

const TITLE = `Projects - ${DATA.name}`;
const DESCRIPTION = `${PROJECTS.length} projects by ${DATA.name}, an AI engineer and full-system builder: AI agents and security, developer tooling, interview readiness, compliance, education and agriculture. Each one has a full case study.`;
const URL = `${SITE_URL}/projects`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: "website", images: [{ url: OG_IMAGE, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-12">
      <JsonLd data={projectsHubLd(PROJECTS)} />
      <JsonLd data={breadcrumbLd([{ name: "Home", url: SITE_URL + "/" }, { name: "Projects", url: URL }])} />

      <header className="flex flex-col gap-6">
        <BlurFade inView={false}>
          <Badge variant="outline" className="border-brand/40 text-brand">Projects</Badge>
        </BlurFade>
        <BlurFade inView={false} delay={0.08} duration={0.8}>
          <h1 className="text-5xl font-bold tracking-tighter sm:text-7xl">
            Everything I&apos;ve <span className="font-serif font-normal italic text-brand">built</span>
          </h1>
        </BlurFade>
        <BlurFade inView={false} delay={0.16}>
          <p className="max-w-3xl text-pretty text-xl/relaxed text-muted-foreground sm:text-2xl/relaxed">
            {PROJECTS.length} projects across AI agents and security, developer tooling, interview readiness, compliance, education and agriculture.
            One through-line: a deterministic core, with the model on the language or vision side. Open any project for the full case study.
          </p>
        </BlurFade>
      </header>

      <ul className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((p) => (
          <li key={p.slug} className="h-full">
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
    </main>
  );
}
