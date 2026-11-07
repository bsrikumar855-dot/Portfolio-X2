import { projects } from "@/data/projects";
import { getVideo } from "@/data/videos";
import { WorkIndex } from "./WorkIndex";

/** Home: the five projects as an interactive index with a live preview. */
export function SelectedWork() {
  const items = projects.map((p) => {
    const v = getVideo(p.slug);
    return {
      slug: p.slug,
      title: p.title,
      kicker: p.description,
      meta: `${p.category}. ${p.technologies.slice(0, 3).join(", ")}`,
      principle: p.principle,
      preview: v?.preview,
      poster: v?.posterSmall,
    };
  });
  return (
    <section id="work" className="section work" aria-labelledby="work-h">
      <header className="shead" data-reveal>
        <h2 id="work-h">Selected work</h2>
        <p>Five projects, one through-line: a deterministic core with an LLM language layer.</p>
      </header>

      <WorkIndex items={items} />

      <p className="work__all" data-reveal>
        <a href="/work/" className="btn">
          All projects <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}
