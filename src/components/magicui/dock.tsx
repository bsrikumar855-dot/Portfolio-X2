"use client";

import { cn } from "@/lib/utils";
import { useRef, type ReactNode } from "react";

interface DockProps {
  className?: string;
  children: ReactNode;
  /** Size, in px, of the icon directly under the cursor. */
  magnification?: number;
  /** How far from an icon (px) the cursor still enlarges it. */
  distance?: number;
}

interface DockIconProps {
  className?: string;
  children?: ReactNode;
  /** Text of the hover label above the icon. */
  label?: string;
}

const BASE_SIZE = 40;
const BASE_ICON_SIZE = 20;
const ICON_SIZE_RATIO = 0.5;

/**
 * macOS-style dock: icons grow as the cursor nears them. The sizes are written straight to the DOM from one
 * animation-frame loop (no React re-renders, no animation library); the CSS in globals.css eases the change.
 */
const Dock = ({ className, children, magnification = 60, distance = 100 }: DockProps) => {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const pointerX = useRef(Infinity);

  const paint = () => {
    frame.current = 0;
    const icons = root.current?.querySelectorAll<HTMLElement>("[data-dock-icon]");
    if (!icons) return;
    const x = pointerX.current;
    // Read every position first, then write, so the browser lays out once
    const centres = Array.from(icons, (el) => {
      const r = el.getBoundingClientRect();
      return r.left + r.width / 2;
    });
    icons.forEach((el, i) => {
      const t = Math.max(0, 1 - Math.abs(x - centres[i]) / distance);
      const size = BASE_SIZE + (magnification - BASE_SIZE) * t;
      const icon = BASE_ICON_SIZE + (magnification * ICON_SIZE_RATIO - BASE_ICON_SIZE) * t;
      el.style.width = el.style.height = `${size}px`;
      const inner = el.firstElementChild as HTMLElement | null;
      if (inner) inner.style.width = inner.style.height = `${icon}px`;
    });
  };

  const schedule = (x: number) => {
    pointerX.current = x;
    if (!frame.current) frame.current = requestAnimationFrame(paint);
  };

  return (
    <div
      ref={root}
      onPointerMove={(e) => {
        // Hover magnification is for a mouse; skip touch, and skip on a slow device (see PerfGuard)
        if (e.pointerType === "mouse" && document.documentElement.dataset.perf !== "low") schedule(e.clientX);
      }}
      onPointerLeave={() => schedule(Infinity)}
      className={cn("mx-auto w-max h-full flex items-end justify-center overflow-visible rounded-full border", className)}
    >
      {children}
    </div>
  );
};

const DockIcon = ({ className, children, label }: DockIconProps) => (
  <div
    data-dock-icon
    style={{ width: BASE_SIZE, height: BASE_SIZE }}
    className={cn("group/dock relative flex aspect-square items-center justify-center rounded-full shrink-0", className)}
  >
    <div style={{ width: BASE_ICON_SIZE, height: BASE_ICON_SIZE }} className="flex items-center justify-center">
      {children}
    </div>
    {label && (
      // CSS-only label: shown on hover, or on keyboard focus. The control inside already carries an aria-label.
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-3 -translate-x-1/2 whitespace-nowrap rounded-xl bg-primary px-4 py-2 text-sm text-primary-foreground opacity-0 transition-opacity duration-150 after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-x-[6px] after:border-t-[6px] after:border-x-transparent after:border-t-primary group-hover/dock:opacity-100 group-has-[:focus-visible]/dock:opacity-100"
      >
        {label}
      </span>
    )}
  </div>
);

export { Dock, DockIcon };
export type { DockProps, DockIconProps };
