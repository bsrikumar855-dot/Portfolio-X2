"use client";

import { useEffect } from "react";

const KEY = "perf";

/**
 * Keeps the site smooth on slower machines. While the visitor scrolls it watches the real frame times;
 * if scrolling cannot keep up it switches to a low-power mode: no glass refraction, no hero pulses,
 * and native scrolling instead of the smoothed kind. Remembered for the session. Fast machines never see it.
 */
export function PerfGuard() {
  useEffect(() => {
    const root = document.documentElement;
    const degrade = () => {
      root.dataset.perf = "low";
      try {
        sessionStorage.setItem(KEY, "low");
      } catch {}
      window.dispatchEvent(new Event("perf-low"));
    };
    try {
      if (sessionStorage.getItem(KEY) === "low") {
        degrade();
        return;
      }
    } catch {}

    let scrolling = false;
    let last = 0;
    let raf = 0;
    let idle = 0;
    let samples: number[] = [];
    let strikes = 0;

    const loop = (t: number) => {
      raf = 0;
      if (!scrolling) return;
      if (document.visibilityState === "visible" && last) {
        const d = t - last;
        if (d < 200) samples.push(d); // a long gap is a pause, not slow frames
      }
      last = t;
      if (samples.length >= 40) {
        const avg = samples.reduce((a, b) => a + b, 0) / samples.length;
        samples = [];
        strikes = avg > 26 ? strikes + 1 : 0; // slower than about 38 fps
        if (strikes >= 2) {
          degrade();
          cleanup();
          return;
        }
      }
      raf = requestAnimationFrame(loop);
    };

    const onScroll = () => {
      scrolling = true;
      window.clearTimeout(idle);
      idle = window.setTimeout(() => {
        scrolling = false;
        last = 0;
      }, 160);
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const cleanup = () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(idle);
      cancelAnimationFrame(raf);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return cleanup;
  }, []);

  return null;
}
