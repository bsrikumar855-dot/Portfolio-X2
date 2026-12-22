import { ArrowRight } from "lucide-react";
import Link from "next/link";
import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { PROJECTS, getProject } from "@/data/projects";
import { FEATURED } from "@/data/site";

export function Projects() {
  const projects = FEATURED.map((slug) => getProject(slug)!);
  return (
    <section id="projects" className="scroll-mt-24">
      <div className="flex flex-col gap-y-10">
        <SectionHeading
          label="Selected work"
          title="Things I've built"
          lead="One through-line: a deterministic core with a model on the language or vision side. Open any project for the full case study."
        />
                <ul className="mx-auto grid w-full max-w-5xl auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2">
          {projects.map((p, i) => (
            <li key={p.slug} className="h-full">
              <BlurFade delay={(i % 2) * 0.07} className="h-full">
                <ProjectCard project={p} />
              </BlurFade>
            </li>
          ))}
        </ul>
        <BlurFade className="flex justify-center">
          <Link
            href="/projects"
            className="group inline-flex h-11 items-center gap-2 rounded-full border border-border px-6 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/50 hover:text-brand"
          >
            See all {PROJECTS.length} projects
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </Link>
        </BlurFade>
      </div>
    </section>
  );
}
