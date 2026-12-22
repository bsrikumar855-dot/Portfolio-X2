import Link from "next/link";
import { ChatButton } from "@/components/chat/chat-button";
import { LiquidGlass } from "@/components/liquid-glass";
import { Dock, DockIcon } from "@/components/magicui/dock";
import { ModeToggle } from "@/components/mode-toggle";
import { Separator } from "@/components/ui/separator";
import { DATA } from "@/data/site";

const iconCls =
  "rounded-3xl cursor-pointer size-full bg-transparent p-0 text-foreground/70 hover:text-foreground hover:bg-white/15 dark:hover:bg-white/10 transition-colors";
const glyph = "size-full overflow-hidden rounded-sm object-contain";

function NavLink({ href, label, icon: Icon }: { href: string; label: string; icon: React.ComponentType<{ className?: string }> }) {
  const external = href.startsWith("http") || href.startsWith("mailto:") || href.endsWith(".pdf");
  const icon = (
    <DockIcon className={iconCls} label={label}>
      <Icon className={glyph} />
    </DockIcon>
  );
  return external ? (
    <a href={href} aria-label={label} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer">
      {icon}
    </a>
  ) : (
    // The home page is the heaviest route: don't download it in the background from every page, fetch it on click
    <Link href={href} aria-label={label} prefetch={href === "/" || href.startsWith("/#") ? false : undefined}>
      {icon}
    </Link>
  );
}

export default function Navbar() {
  return (
    <nav aria-label="Primary" className="rise pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center" style={{ "--d": "0.45s", "--t": "0.6s", "--y": "18px" } as React.CSSProperties}>
      <Dock className="pointer-events-auto relative mx-0 flex h-14 w-max shrink-0 origin-bottom scale-[0.74] gap-1 min-[400px]:scale-[0.86] border-0 bg-transparent p-2 sm:scale-100 sm:gap-2">
        <LiquidGlass />
        {DATA.navbar.map((item) => (
          <NavLink key={item.label} href={item.href} label={item.label} icon={item.icon} />
        ))}
        <Separator orientation="vertical" className="m-auto h-2/3 w-px bg-foreground/15" />
        {Object.entries(DATA.social).map(([name, social]) => (
          <NavLink key={name} href={social.url} label={name} icon={social.icon} />
        ))}
        <Separator orientation="vertical" className="m-auto h-2/3 w-px bg-foreground/15" />
        <DockIcon className={iconCls} label="Ask about me">
          <ChatButton />
        </DockIcon>
        <DockIcon className={iconCls} label="Theme">
          <ModeToggle />
        </DockIcon>
      </Dock>
    </nav>
  );
}
