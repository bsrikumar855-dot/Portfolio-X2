"use client";

import { useEffect, useRef, useState } from "react";

export type IndexItem = {
  slug: string;
  title: string;
  kicker: string;
  meta: string;
  principle?: string;
  preview?: string;
  poster?: string;
};

/**
 * The home page's project index. A large type list; the row you point at (or focus with the keyboard) lights
 * up and its launch-video loop plays in the sticky panel beside the list (only the active one plays, and the
 * file is fetched on first use). Below 900px the panel is dropped and the rows stand alone. Every row is a
 * plain link to the case study.
 */
export function WorkIndex({ items }: { items: IndexItem[] }) {
  const [active, setActive] = useState(0);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const mq = matchMedia("(min-width: 900px)");
    const still =
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    const sync = () => {
      vids.current.forEach((v, i) => {
        const it = items[i];
        if (!v || !it) return;
        if (i === active && mq.matches && !still && it.preview) {
          if (!v.getAttribute("src")) v.src = it.preview;
          void v.play().catch(() => {});
        } else v.pause();
      });
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [active, items]);

  const cur = items[active];
  return (
    <div className="wix">
      <ul className="wix__list">
        {items.map((it, i) => (
          <li key={it.slug} data-reveal style={{ ["--d" as string]: i }}>
            <a
              href={`/work/${it.slug}/`}
              className="wix__row"
              data-active={active === i}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <span className="wix__title">{it.title}</span>
              <span className="wix__kicker">{it.kicker}</span>
              <span className="wix__meta">{it.meta}</span>
              <span className="wix__go" aria-hidden="true">
                →
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="wix__stage" aria-hidden="true">
        <div className="wix__frame">
          {items.map((it, i) => (
            <div key={it.slug} className="wix__pv" data-active={active === i} inert>
              {it.preview ? (
                <video
                  ref={(n) => void (vids.current[i] = n)}
                  muted
                  loop
                  playsInline
                  preload="none"
                  poster={it.poster}
                  tabIndex={-1}
                  disablePictureInPicture
                  disableRemotePlayback
                />
              ) : (
                <div className="wix__nov">
                  <span>{it.title}</span>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="wix__cap">
          <p className="wix__cap-t">{cur?.principle ?? cur?.title}</p>
          <p className="wix__cap-m">{cur?.meta}</p>
        </div>
      </div>
    </div>
  );
}
