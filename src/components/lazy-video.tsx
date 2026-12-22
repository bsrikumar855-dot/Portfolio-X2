"use client";

import { useEffect, useRef, useState } from "react";

/** A muted looping preview that only starts downloading when it is about to scroll into view, and pauses when it leaves. */
export function LazyVideo({ name, className }: { name: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
        const v = ref.current;
        if (v && v.src) entry.isIntersecting ? v.play().catch(() => {}) : v.pause();
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={near ? `/assets/video/${name}.preview.mp4` : undefined}
      // The small poster (~15-20 KB) is in the server HTML so it paints with the page; only the video file waits
      poster={`/assets/video/${name}.poster-sm.jpg`}
      autoPlay
      loop
      muted
      playsInline
      preload="none"
      aria-hidden
      className={className}
    />
  );
}
