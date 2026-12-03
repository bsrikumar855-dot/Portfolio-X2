import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { getProject } from "@/data/projects";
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
      </div>
    </section>
  );
}
