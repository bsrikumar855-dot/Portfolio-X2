import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DATA } from "@/data/site";
import { cn } from "@/lib/utils";

/** My photo, cropped to the face the same way as in the hero. */
export function MeAvatar({ className }: { className?: string }) {
  return (
    <Avatar className={cn("size-8 border border-border", className)}>
      <AvatarImage alt={DATA.name} src={DATA.avatarUrl} className="origin-[50%_26%] scale-[1.55] object-cover" />
      <AvatarFallback>{DATA.initials}</AvatarFallback>
    </Avatar>
  );
}
