import { experiments } from "@/data/experiments";
import { logoGroups, logos } from "@/data/logos";
import { projects } from "@/data/projects";
import { getVideo } from "@/data/videos";
import { LoopVideo } from "./LoopVideo";

/** /work, part one: the five projects as an uneven grid of cards. The title link covers the whole card. */
export function Gallery() {
  return (
    <section className="section gal" aria-label="Case studies">
      <ul className="gal__grid">
        {projects.map((p, i) => {
          const v = getVideo(p.slug);
          return (
            <li key={p.slug} className={`gal__card gal__card--${i % 5}`} data-reveal style={{ ["--d" as string]: i % 2 }}>
              <div className="gal__art" aria-hidden="true">
                {v ? (
                  <LoopVideo src={v.preview} poster={v.posterSmall} />
                ) : (
                  <div className="wix__nov">
                    <em>{p.principle}</em>
                  </div>
                )}
              </div>
              <div className="gal__body">
                <h2 className="gal__title">
                  <a href={`/work/${p.slug}/`} className="gal__link">
                    {p.title}
                  </a>
                </h2>
                <p className="gal__kicker">{p.description}</p>
                <ul className="pills" aria-label={`${p.title} stack`}>
                  {p.technologies.slice(0, 5).map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <p className="gal__when">{p.category}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** /work, part two: smaller builds and experiments as native disclosure rows (keyboard and screen-reader friendly with no script). */
export function MoreBuilds() {
  return (
    <section id="more" className="section more" aria-labelledby="more-h">
      <header className="shead" data-reveal>
        <h2 id="more-h">The lab</h2>
        <p>Hackathon submissions and experiments, described by what they are and what they are not.</p>
      </header>

      <ul className="more__list">
        {experiments.map((e) => (
          <li key={e.id} data-reveal>
            <details className="more__item">
              <summary>
                <span className="more__title">{e.title}</span>
                <span className="more__kicker">{e.tags.join(" · ")}</span>
                <span className="more__when">{e.id}</span>
                <span className="more__plus" aria-hidden="true" />
              </summary>
              <div className="more__body">
                <p className="more__problem">{e.note}</p>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** /work, part three: the technologies, by what they were used for. */
export function Toolbox() {
  return (
    <section id="tools" className="section tools" aria-labelledby="tools-h">
      <header className="shead" data-reveal>
        <h2 id="tools-h">Tools</h2>
        <p>Used across the projects above. Not a skill rating.</p>
      </header>

      <div className="tools__groups">
        {logoGroups.map((g) => (
          <div key={g} className="tools__group" data-reveal>
            <h3>{g}</h3>
            <ul>
              {logos
                .filter((l) => l.group === g)
                .map((l) => (
                  <li key={l.id}>
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
                      <path d={l.path} fill="currentColor" />
                    </svg>
                    {l.name}
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
