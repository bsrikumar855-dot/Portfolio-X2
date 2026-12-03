"use client";

import { cn } from "@/lib/utils";
import { BorderBeam } from "@/components/magicui/border-beam";
import { useRef } from "react";

/** Card with a cursor-following glow and a travelling border light on hover. */
export function SpotlightCard({ children, className, beam = true }: { children: React.ReactNode; className?: string; beam?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className={cn(
        "group/card relative isolate overflow-hidden rounded-2xl border border-border bg-card/70 backdrop-blur-sm transition-[transform,box-shadow,border-color] duration-300 ease-out",
        "hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_18px_50px_-18px_color-mix(in_oklab,var(--brand)_35%,transparent)]",
        className
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), color-mix(in oklab, var(--brand) 14%, transparent), transparent 60%)" }}
      />
      {beam && (
        <div className="opacity-0 transition-opacity duration-300 group-hover/card:opacity-100">
          <BorderBeam size={120} duration={8} />
        </div>
      )}
      {children}
    </div>
  );
}
