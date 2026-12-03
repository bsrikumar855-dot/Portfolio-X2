/* eslint-disable @next/next/no-img-element */
import { cn } from "@/lib/utils";

/**
 * Shows square illustration art in a 16:9 frame without cropping it: the whole image is
 * contained, with soft side edges, on near-black so the frame reads in light and dark themes.
 */
export function ArtFrame({ src, alt = "", className, lazy = true, wide = false }: { src: string; alt?: string; className?: string; lazy?: boolean; wide?: boolean }) {
  return (
    <div className={cn("relative aspect-video overflow-hidden bg-neutral-950", className)}>
      <img src={src} alt={alt} decoding="async" loading={lazy ? "lazy" : undefined} className={cn("absolute inset-y-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2", !wide && "[mask-image:linear-gradient(to_right,transparent,#000_14%,#000_86%,transparent)]")} />
    </div>
  );
}
