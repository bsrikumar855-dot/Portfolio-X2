import { cn } from "@/lib/utils";

interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  reverse?: boolean;
  pauseOnHover?: boolean;
  repeat?: number;
  duration?: string;
}

export function Marquee({ className, reverse, pauseOnHover = true, children, repeat = 3, duration = "40s", ...props }: MarqueeProps) {
  return (
    <div
      {...props}
      style={{ "--duration": duration, "--gap": "0.75rem" } as React.CSSProperties}
      className={cn("group flex overflow-hidden p-1 [gap:var(--gap)] [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]", className)}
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
    </div>
  );
}
