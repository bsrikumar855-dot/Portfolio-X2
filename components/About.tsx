import Image from "next/image";
import { site } from "@/data/site";

/** About. One large statement, then a short working note beside a portrait. */
export function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-h">
      <div className="section about__inner">
        <h2 id="about-h" className="sr-only">
          About
        </h2>

        <p className="about__lede" data-reveal>
          I&apos;m Shreekumar, a full-system builder. I turn difficult technical problems into <em>products people can use</em>, and keep the
          model out of the decisions that have to be right.
        </p>

        <div className="about__grid">
          <div className="about__text" data-reveal>
            <p>
              <b>What I build:</b> products where AI meets interface: exam grading, AI compliance, engineering risk, developer tooling and
              consumer energy.
            </p>
            <p>
              <b>What I care about:</b> deterministic trust boundaries. A hard line between decision logic and the LLM language layer, treated as
              an architecture and safety requirement.
            </p>
            <p>
              <b>How I work:</b> spec-driven and test-enforced. I verify what agents and collaborators report against the real repository state
              instead of trusting summaries.
            </p>
            <p>
              <b>Now:</b> taking GradeMIND toward CBSE-grade production, and PRYSM as a continuous compliance operating system.
            </p>
            <p>
              <b>Background:</b> {site.education.degree}, {site.education.school}, {site.education.city}. {site.role}.
            </p>
          </div>

          {site.portrait ? (
            <figure className="about__photo" data-reveal style={{ ["--d" as string]: 2 }}>
              <Image src={site.portrait} alt="Portrait of Shreekumar B" width={960} height={1200} sizes="(min-width: 900px) 30vw, 100vw" loading="lazy" />
            </figure>
          ) : null}
        </div>
      </div>
    </section>
  );
}
