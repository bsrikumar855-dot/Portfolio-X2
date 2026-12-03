"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A fine line grid with light pulses running along it. With `interactive`, a soft spotlight lights
 * the grid under the cursor (it drifts on its own on touch screens and when the pointer is idle).
 * Pure CSS plus one rAF loop that only runs while the backdrop is on screen. Static for reduced motion.
 */

// Pulses ride the grid lines: which line (in cells from the top/left), how long a lap takes, and a head start
const PULSES = [
  { axis: "x", line: 3, dur: 9, delay: -2 },
  { axis: "x", line: 7, dur: 13, delay: -8 },
  { axis: "x", line: 10, dur: 11, delay: -5 },
  { axis: "y", line: 6, dur: 10, delay: -1 },
  { axis: "y", line: 13, dur: 14, delay: -9 },
  { axis: "y", line: 21, dur: 12, delay: -4 },
  { axis: "y", line: 28, dur: 9.5, delay: -7 },
] as const;

export function Backdrop({ interactive = false, cell = 56, className }: { interactive?: boolean; cell?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!interactive || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let tx = 0, ty = 0, cx = 0, cy = 0;
    let lastMove = -Infinity;
    let raf = 0;
    let visible = true;
    let started = false;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      lastMove = performance.now();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
    };

    const tick = (t: number) => {
      raf = 0;
      if (!visible) return;
      const { width: w, height: h } = el.getBoundingClientRect();
      if (t - lastMove > 2500) {
        // idle: wander slowly so the grid always has some life
        tx = w * (0.5 + 0.3 * Math.sin(t / 3400));
        ty = h * (0.3 + 0.1 * Math.sin(t / 2500 + 1));
      }
      if (!started) {
        cx = tx;
        cy = ty;
        started = true;
      }
      cx += (tx - cx) * 0.1;
      cy += (ty - cy) * 0.1;
      el.style.setProperty("--mx", `${cx.toFixed(1)}px`);
      el.style.setProperty("--my", `${cy.toFixed(1)}px`);
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [interactive]);

  return (
    <div ref={ref} aria-hidden className={cn("hb pointer-events-none", className)} style={{ "--cell": `${cell}px` } as React.CSSProperties}>
      <div className="hb-fade">
        <div className="hb-grid" />
        {interactive && <div className="hb-lit" />}
        {interactive && <div className="hb-glow" />}
        {PULSES.map((p, i) => (
          <span
            key={i}
            className="hb-pulse"
            data-axis={p.axis}
            style={{ [p.axis === "x" ? "top" : "left"]: `calc(var(--cell) * ${p.line})`, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s` } as React.CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}
