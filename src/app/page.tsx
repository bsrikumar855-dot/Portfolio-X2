import { JsonLd } from "@/components/json-ld";
import { About } from "@/components/sections/about";
import { Achievements } from "@/components/sections/achievements";
import { Contact } from "@/components/sections/contact";
import { Certifications } from "@/components/sections/certifications";
import { Experience } from "@/components/sections/experience";
import { Education } from "@/components/sections/education";
import { GithubHeatmap } from "@/components/sections/github-heatmap";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills, Stack } from "@/components/sections/skills";
import { personLd } from "@/lib/seo";

export default function Page() {
  return (
    <main className="flex flex-col gap-24 sm:gap-32">
      <JsonLd data={personLd()} />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Achievements />
      <GithubHeatmap />
      <Stack />
      <Experience />
      <Education />
      <Certifications />
      <Contact />
    </main>
  );
}
