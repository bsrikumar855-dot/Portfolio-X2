import { chapters, nextProject, projects, type Project, type Section } from "@/data/projects";
import { getVideo, musicCredit } from "@/data/videos";
import { ProjectVideo } from "./ProjectVideo";

function Steps({ caption, steps }: { caption: string; steps: NonNullable<Section["diagram"]>["steps"] }) {
  return (
    <figure className="gates" data-reveal>
      <ol className="gates__list">
        {steps.map((s, i) => (
          <li key={s.label} style={{ ["--i" as string]: i }}>
            <span className="gates__n">{String(i + 1).padStart(2, "0")}</span>
            <span className="gates__name">
              {s.label}
              {s.kind ? <span className={`gates__kind gates__kind--${s.kind}`}>{s.kind === "core" ? "Deterministic core" : "LLM layer"}</span> : null}
            </span>
            {s.note ? <span className="gates__q">{s.note}</span> : null}
          </li>
        ))}
      </ol>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Body({ s, project, isResult }: { s: Section; project: Project; isResult: boolean }) {
  return (
    <div className="case__col">
      {s.paragraphs?.map((p, i) => (
        <p key={p} className={i === 0 ? "case__lede" : undefined}>
          {p}
        </p>
      ))}
      {s.diagram ? <Steps {...s.diagram} /> : null}
      {s.bullets ? (
        <ul className="case__list">
          {s.bullets.map((b) => (
            <li key={b} data-reveal>
              <p>{b}</p>
            </li>
          ))}
        </ul>
      ) : null}
      {isResult && project.metrics.length > 0 ? (
        <dl className="facts">
          {project.metrics.map((m) => (
            <div key={m.label} className="facts__row">
              <dd>{m.value}</dd>
              <dt>{m.label}</dt>
            </div>
          ))}
        </dl>
      ) : null}
      {s.todo ? <p className="case__note">{s.todo}</p> : null}
    </div>
  );
}

/** One project's case study: title, launch video, then label-left sections, then the next project. */
export function CaseStudy({ project }: { project: Project }) {
  const next = nextProject(project.slug);
  const video = getVideo(project.slug);
  const meta = [project.category, project.role, project.team, project.status].filter(Boolean).join(". ");
  return (
    <>
      <main id="main" className="case">
        <header className="section case__head">
          <a href="/work/" className="case__back">
            <span aria-hidden="true">←</span> All projects
          </a>
          <h1 className="case__title">{project.title}</h1>
          {project.principle ? <p className="case__kicker">{project.principle}</p> : null}
          <p className="case__meta">{meta}</p>
          <ul className="pills" aria-label="Stack">
            {project.technologies.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {project.links.length > 0 ? (
            <p className="links">
              {project.links.map((l) => (
                <a key={l.href} href={l.href} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
                  {l.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </p>
          ) : null}
        </header>

        {video ? (
          <div className="section case__hero">
            <ProjectVideo video={video} title={project.title} />
            {video.credited !== false ? (
            <p className="case__credit">
              <a href={musicCredit.href} target="_blank" rel="noopener noreferrer">
                {musicCredit.text}
              </a>
            </p>
              ) : null}
          </div>
        ) : null}

        <article className="case__body">
          {chapters.map((c) => {
            const s = project.sections[c.key];
            return (
              <section key={c.key} aria-labelledby={`${c.key}-h`} data-reveal={c.key === "context" || c.key === "approach" ? "" : undefined}>
                <h2 id={`${c.key}-h`}>{c.label}</h2>
                <Body s={s} project={project} isResult={c.key === "result"} />
              </section>
            );
          })}
        </article>

        <aside className="section case__next" aria-label="Next case study">
          <a href={`/work/${next.slug}/`} className="case__next-link">
            <span>
              Next project {String(projects.findIndex((p) => p.slug === next.slug) + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
            <strong>
              {next.title} <span aria-hidden="true">→</span>
            </strong>
          </a>
        </aside>
      </main>
    </>
  );
}
