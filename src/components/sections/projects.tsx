import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { PROJECTS } from "@/data/projects";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24">
      <div className="flex flex-col gap-y-10">
        <SectionHeading
          label="Selected work"
          title="Things I've built"
          lead="One through-line: a deterministic core with an LLM language layer. Open any project for the full case study."
        />
        <ul className="mx-auto grid w-full max-w-5xl auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <li key={p.slug} className="h-full">
              <BlurFade delay={(i % 3) * 0.07} className="h-full">
                <ProjectCard project={p} />
              </BlurFade>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
