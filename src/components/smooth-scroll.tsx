"use client";

import type Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Inertial smooth scrolling (Lenis) for mouse and trackpad users. It is skipped on touch screens, which already
 * scroll smoothly on their own, and for reduced motion. The library is fetched after the page is idle, so it never
 * competes with the first paint.
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    // A machine that cannot keep up gets native scrolling, which runs off the main thread
    if (document.documentElement.dataset.perf === "low") return;

    let raf = 0;
    let cancelled = false;
    let idle = 0;
    const onLow = () => {
      cancelAnimationFrame(raf);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };

    const start = async () => {
      const { default: Lenis } = await import("lenis");
      if (cancelled || document.documentElement.dataset.perf === "low") return;
      const lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 3.2), anchors: true });
      lenisRef.current = lenis;
      window.addEventListener("perf-low", onLow, { once: true });
      const loop = (time: number) => {
        lenis.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    };

    if ("requestIdleCallback" in window) idle = window.requestIdleCallback(start, { timeout: 3000 });
    else idle = globalThis.setTimeout(start, 1500) as unknown as number;

    return () => {
      cancelled = true;
      if ("cancelIdleCallback" in window) window.cancelIdleCallback(idle);
      else globalThis.clearTimeout(idle);
      window.removeEventListener("perf-low", onLow);
      cancelAnimationFrame(raf);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  // New page: start at the top instantly (hash links are handled by Lenis anchors / the browser)
  useEffect(() => {
    if (!window.location.hash) lenisRef.current?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
