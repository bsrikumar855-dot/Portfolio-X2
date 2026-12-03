import Image from "next/image";
import { DATA } from "@/data/site";
import { cn } from "@/lib/utils";

/** My photo, cropped to the face the same way as in the hero (served small and optimised). */
export function MeAvatar({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-block size-8 shrink-0 overflow-hidden rounded-full border border-border bg-muted", className)}>
      <Image src={DATA.avatarUrl} alt={DATA.name} width={96} height={96} sizes="48px" className="size-full origin-[50%_26%] scale-[1.55] object-cover" />
    </span>
  );
}
