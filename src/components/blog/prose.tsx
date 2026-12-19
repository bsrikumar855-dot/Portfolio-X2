import Link from "next/link";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";

const text = (node: React.ReactNode): string =>
  typeof node === "string" || typeof node === "number"
    ? String(node)
    : Array.isArray(node)
      ? node.map(text).join("")
      : node && typeof node === "object" && "props" in node
        ? text((node as { props: { children?: React.ReactNode } }).props.children)
        : "";

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

function Heading({ level, children }: { level: 2 | 3; children?: React.ReactNode }) {
  const id = slugify(text(children));
  const Tag = level === 2 ? "h2" : "h3";
  return (
    <Tag
      id={id || undefined}
      className={cn(
        "scroll-mt-24 text-balance font-bold tracking-tight text-foreground",
        level === 2 ? "mt-6 text-2xl sm:text-3xl" : "mt-2 text-xl sm:text-2xl",
      )}
    >
      {children}
    </Tag>
  );
}

const components: Components = {
  // A post's own title is the page <h1>, so "#" inside a post is treated as a section heading.
  h1: ({ children }) => <Heading level={2}>{children}</Heading>,
  h2: ({ children }) => <Heading level={2}>{children}</Heading>,
  h3: ({ children }) => <Heading level={3}>{children}</Heading>,
  h4: ({ children }) => <Heading level={3}>{children}</Heading>,
  p: ({ children }) => <p className="text-pretty text-lg/8 text-foreground/80">{children}</p>,
  a: ({ href = "", children }) => {
    const cls = "font-medium text-foreground underline decoration-brand/50 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand";
    if (href.startsWith("/") || href.startsWith("#")) {
      return <Link href={href} className={cls}>{children}</Link>;
    }
    const external = /^https?:\/\//.test(href);
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  },
  strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
  em: ({ children }) => <em className="font-serif italic">{children}</em>,
  ul: ({ children }) => <ul className="flex list-disc flex-col gap-2.5 pl-6 text-lg/8 text-foreground/80 marker:text-brand">{children}</ul>,
  ol: ({ children }) => <ol className="flex list-decimal flex-col gap-2.5 pl-6 text-lg/8 text-foreground/80 marker:text-muted-foreground">{children}</ol>,
  li: ({ children }) => <li className="pl-1">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-brand pl-6 font-serif text-xl italic leading-relaxed text-foreground sm:text-2xl [&_p]:text-inherit">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-4 border-border" />,
  pre: ({ children }) => (
    <pre className="overflow-x-auto rounded-2xl border border-border bg-card/70 p-5 font-mono text-sm leading-relaxed text-foreground [&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-[inherit]">
      {children}
    </pre>
  ),
  code: ({ className, children }) => (
    <code className={cn("rounded-md border border-border bg-card/70 px-1.5 py-0.5 font-mono text-[0.85em] text-foreground", className)}>{children}</code>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto rounded-2xl border border-border">
      <table className="w-full border-collapse text-left text-base">{children}</table>
    </div>
  ),
  th: ({ children }) => <th className="border-b border-border bg-card/70 px-4 py-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">{children}</th>,
  td: ({ children }) => <td className="border-b border-border px-4 py-3 align-top text-foreground/80 last:border-b-0">{children}</td>,
  img: ({ src, alt }) => (
    // Plain <img>: post images are authored in the repo and sized by the post, not by next/image.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} loading="lazy" className="w-full rounded-2xl border border-border" />
  ),
};

export function Prose({ children }: { children: string }) {
  return (
    <div className="flex flex-col gap-6">
      <Markdown remarkPlugins={[remarkGfm]} components={components} skipHtml>
        {children}
      </Markdown>
    </div>
  );
}
