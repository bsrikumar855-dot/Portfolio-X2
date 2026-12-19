import { cn } from "@/lib/utils";

interface BorderBeamProps {
  size?: number;
  duration?: number;
  delay?: number;
  className?: string;
}

/** A light that travels around the border of its (relatively positioned) parent. Pure CSS (`.beam` in globals.css). */
export function BorderBeam({ size = 90, duration = 7, delay = 0, className }: BorderBeamProps) {
  return (
    <div className="pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]">
      <div
        className={cn("beam absolute aspect-square bg-gradient-to-l from-brand via-brand/60 to-transparent", className)}
        style={{ width: size, offsetPath: `rect(0 auto auto 0 round ${size}px)`, "--dur": `${duration}s`, "--del": `${-delay}s` } as React.CSSProperties}
      />
    </div>
  );
}
