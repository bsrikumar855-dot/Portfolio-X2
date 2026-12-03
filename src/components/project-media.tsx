"use client";

import { Play } from "lucide-react";
import { useRef, useState } from "react";

/** Launch video: a muted looping preview, swapped for the full video (with sound) on click. */
export function ProjectMedia({ video, title }: { video?: string; title: string; art?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [full, setFull] = useState(false);
  if (!video) return null;

  function play() {
    const v = ref.current;
    if (!v) return;
    setFull(true);
    v.pause();
    v.removeAttribute("loop");
    v.muted = false;
    v.controls = true;
    v.poster = `/assets/video/${video}.jpg`;
    v.src = `/assets/video/${video}.mp4`;
    v.load();
    v.play().catch(() => {});
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-neutral-950 shadow-[0_30px_80px_-30px_color-mix(in_oklab,var(--brand)_30%,transparent)]">
      <video
        ref={ref}
        className="aspect-video w-full object-cover"
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        poster={`/assets/video/${video}.poster-sm.jpg`}
        aria-label={`${title} launch video`}
      >
        <source src={`/assets/video/${video}.preview.mp4`} type="video/mp4" />
      </video>
      {!full && (
        <button
          type="button"
          onClick={play}
          className="group absolute bottom-4 right-4 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground shadow-lg transition-all duration-300 hover:-translate-y-0.5"
        >
          <Play className="size-4 fill-current" aria-hidden />
          Watch the launch video
        </button>
      )}
    </div>
  );
}
