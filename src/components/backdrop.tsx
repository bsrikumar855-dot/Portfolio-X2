"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A fine line grid with light pulses running along it. With `interactive`, a soft spotlight lights
 * the grid under the cursor (it drifts on its own on touch screens and when the pointer is idle).
 *
 * Built to be cheap: the pulses are compositor animations, and the spotlight is a small element that
 * is only ever moved with transforms, so nothing is repainted while it runs. One rAF loop, which only
 * runs while the backdrop is on screen. Static for reduced motion.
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

const SPOT = 560; // keep in step with .hb-spot in globals.css

export function Backdrop({ interactive = false, cell = 56, className }: { interactive?: boolean; cell?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const spot = spotRef.current;
    const grid = gridRef.current;
    if (!interactive || !el || !spot || !grid || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let tx = 0, ty = 0, cx = 0, cy = 0;
    let lastMove = -Infinity;
    let raf = 0;
    let visible = true;
    let started = false;
    let w = el.offsetWidth;
    let h = el.offsetHeight;

    const mod = (n: number) => ((n % cell) + cell) % cell;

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
      if (t - lastMove > 2500) {
        // idle: wander slowly so the grid always has some life
        tx = w * (0.5 + 0.3 * Math.sin(t / 3400));
        ty = h * (0.3 + 0.1 * Math.sin(t / 2500 + 1));
      }
      if (!started) {
        cx = tx;
        cy = ty;
        started = true;
        spot.style.opacity = "1";
      }
      cx += (tx - cx) * 0.1;
      cy += (ty - cy) * 0.1;
      // whole pixels, so the bright lines land exactly on the base grid
      const left = Math.round(cx - SPOT / 2);
      const top = Math.round(cy - SPOT / 2);
      spot.style.transform = `translate3d(${left}px, ${top}px, 0)`;
      grid.style.transform = `translate3d(${mod(-left)}px, ${mod(-top)}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    const ro = new ResizeObserver(() => {
      w = el.offsetWidth;
      h = el.offsetHeight;
    });
    io.observe(el);
    ro.observe(el);
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [interactive, cell]);

  return (
    <div ref={ref} aria-hidden className={cn("hb pointer-events-none", className)} style={{ "--cell": `${cell}px` } as React.CSSProperties}>
      <div className="hb-grid" />
      {interactive && (
        <div className="hb-spotwrap">
          <div ref={spotRef} className="hb-spot">
            <div ref={gridRef} className="hb-spot-grid" />
          </div>
        </div>
      )}
      {PULSES.map((p, i) => (
        <span
          key={i}
          className="hb-pulse"
          data-axis={p.axis}
          style={{ [p.axis === "x" ? "top" : "left"]: `calc(var(--cell) * ${p.line})`, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s` } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
