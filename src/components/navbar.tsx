import Link from "next/link";
import { ChatButton } from "@/components/chat/chat-button";
import { LiquidGlass } from "@/components/liquid-glass";
import { Dock, DockIcon } from "@/components/magicui/dock";
import { ModeToggle } from "@/components/mode-toggle";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipArrow, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { DATA } from "@/data/site";

const iconCls =
  "rounded-3xl cursor-pointer size-full bg-transparent p-0 text-foreground/70 hover:text-foreground hover:bg-white/15 dark:hover:bg-white/10 transition-colors";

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
    <nav aria-label="Primary" className="rise pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center" style={{ "--d": "0.45s", "--t": "0.6s", "--y": "18px" } as React.CSSProperties}>
      <Dock className="pointer-events-auto relative mx-0 flex h-14 w-max shrink-0 origin-bottom scale-[0.74] gap-1 min-[400px]:scale-[0.86] border-0 bg-transparent p-2 sm:scale-100 sm:gap-2">
        <LiquidGlass />
        {DATA.navbar.map((item) => (
          <NavLink key={item.label} href={item.href} label={item.label}>
            <DockIcon className={iconCls}>
              <item.icon className="size-full overflow-hidden rounded-sm object-contain" />
            </DockIcon>
          </NavLink>
        ))}
        <Separator orientation="vertical" className="m-auto h-2/3 w-px bg-foreground/15" />
        {Object.entries(DATA.social).map(([name, social]) => (
          <NavLink key={name} href={social.url} label={name}>
            <DockIcon className={iconCls}>
              <social.icon className="size-full overflow-hidden rounded-sm object-contain" />
            </DockIcon>
          </NavLink>
        ))}
        <Separator orientation="vertical" className="m-auto h-2/3 w-px bg-foreground/15" />
        <Tip label="Ask about me">
          <DockIcon className={iconCls}>
            <ChatButton className="size-full cursor-pointer" />
          </DockIcon>
        </Tip>
        <Tip label="Theme">
          <DockIcon className={iconCls}>
            <ModeToggle className="size-full cursor-pointer" />
          </DockIcon>
        </Tip>
      </Dock>
    </nav>
  );
}
