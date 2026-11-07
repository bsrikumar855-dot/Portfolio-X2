import { Dial } from "./Dial";
import { site } from "@/data/site";

/** Contact. One large address, secondary pills, a quiet footer line. */
export function Contact() {
  return (
    <footer id="contact" className="contact" aria-labelledby="contact-h">
      <Dial className="contact__dial" />
      <div className="section contact__inner">
        <h2 id="contact-h" className="contact__h" data-reveal>
          Have something hard to build? Let&apos;s talk.
        </h2>

        <p data-reveal>
          <a href={`mailto:${site.email}`} className="contact__mail">
            {site.email}
          </a>
        </p>

        <p className="contact__pills" data-reveal>
          <a href={site.resume} className="btn" download="Shreekumar-B-Resume.pdf">
            Résumé <span aria-hidden="true">↓</span>
          </a>
          <a href={site.linkedin} className="btn btn--ghost">
            LinkedIn <span aria-hidden="true">↗</span>
            <span className="sr-only"> (external link)</span>
          </a>
          <a href={site.github} className="btn btn--ghost">
            GitHub <span aria-hidden="true">↗</span>
            <span className="sr-only"> (external link)</span>
          </a>
        </p>

        <div className="contact__foot">
          <p>&copy; Shreekumar B. {site.location}.</p>
          <a href="#top" className="contact__top">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
