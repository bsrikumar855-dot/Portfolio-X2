import { cn } from "@/lib/utils";

interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  reverse?: boolean;
  pauseOnHover?: boolean;
  repeat?: number;
  duration?: string;
}

// The soft edges are gradient overlays, not a CSS mask: a mask on a parent of animated children is re-applied every frame.
export function Marquee({ className, reverse, pauseOnHover = true, children, repeat = 3, duration = "40s", ...props }: MarqueeProps) {
  return (
    <div
      {...props}
      style={{ "--duration": duration, "--gap": "0.75rem" } as React.CSSProperties}
      className={cn("group relative flex overflow-hidden p-1 [gap:var(--gap)]", className)}
    >
      {Array.from({ length: repeat }).map((_, i) => (
        <div
          key={i}
          aria-hidden={i > 0}
          className={cn(
            "flex shrink-0 animate-marquee justify-around will-change-transform [gap:var(--gap)]",
            pauseOnHover && "group-hover:[animation-play-state:paused]",
            reverse && "[animation-direction:reverse]"
          )}
        >
          {children}
        </div>
      ))}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[12%] bg-gradient-to-r from-background to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[12%] bg-gradient-to-l from-background to-transparent" />
    </div>
  );
}
