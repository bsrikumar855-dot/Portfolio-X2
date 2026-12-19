import { cn } from "@/lib/utils";

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  yOffset?: number;
  /** Reveal as the element scrolls into view (default). Set false to play once on load, staggered by `delay`. */
  inView?: boolean;
}

/**
 * Pure CSS, so it renders on the server and never waits for JavaScript:
 * - inView={false}: a rise animation on load (see `.rise` in globals.css)
 * - otherwise: a scroll-driven reveal (`.reveal`), which browsers without support simply skip
 * `delay` and `duration` only apply to the on-load variant; a scroll reveal follows the scroll position.
 */
const BlurFade = ({ children, className, delay = 0, duration = 0.6, yOffset = 14, inView = true }: BlurFadeProps) => (
  <div
    className={cn(inView ? "reveal" : "rise", className)}
    style={{ "--d": `${delay}s`, "--t": `${duration}s`, "--y": `${yOffset}px` } as React.CSSProperties}
  >
    {children}
  </div>
);

export default BlurFade;
