import Link from "next/link";
import { Dock, DockIcon } from "@/components/magicui/dock";
import { ModeToggle } from "@/components/mode-toggle";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipArrow, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { DATA } from "@/data/site";

const iconCls =
  "rounded-3xl cursor-pointer size-full bg-background/80 p-0 text-muted-foreground hover:text-foreground hover:bg-muted border border-border transition-colors";

function Tip({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="top" sideOffset={10} className="rounded-xl bg-primary px-4 py-2 text-sm text-primary-foreground">
        <p>{label}</p>
        <TooltipArrow className="fill-primary" />
      </TooltipContent>
    </Tooltip>
  );
}

function NavLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  const external = href.startsWith("http") || href.startsWith("mailto:") || href.endsWith(".pdf");
  return (
    <Tip label={label}>
      {external ? (
        <a href={href} aria-label={label} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer">
          {children}
        </a>
      ) : (
        <Link href={href} aria-label={label}>
          {children}
        </Link>
      )}
    </Tip>
  );
}

export default function Navbar() {
  return (
    <nav aria-label="Primary" className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center">
      <Dock className="pointer-events-auto relative mx-0 flex h-14 w-max shrink-0 origin-bottom scale-[0.86] gap-1 border bg-card/70 p-2 shadow-[0_8px_40px_-8px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:scale-100 sm:gap-2">
        {DATA.navbar.map((item) => (
          <NavLink key={item.label} href={item.href} label={item.label}>
            <DockIcon className={iconCls}>
              <item.icon className="size-full overflow-hidden rounded-sm object-contain" />
            </DockIcon>
          </NavLink>
        ))}
        <Separator orientation="vertical" className="m-auto h-2/3 w-px bg-border" />
        {Object.entries(DATA.social).map(([name, social]) => (
          <NavLink key={name} href={social.url} label={name}>
            <DockIcon className={iconCls}>
              <social.icon className="size-full overflow-hidden rounded-sm object-contain" />
            </DockIcon>
          </NavLink>
        ))}
        <Separator orientation="vertical" className="m-auto h-2/3 w-px bg-border" />
        <Tip label="Theme">
          <DockIcon className={iconCls}>
            <ModeToggle className="size-full cursor-pointer" />
          </DockIcon>
        </Tip>
      </Dock>
    </nav>
  );
}
