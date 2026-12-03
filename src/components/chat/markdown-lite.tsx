import type { ReactNode } from "react";

// Links the assistant may render. Anything else is shown as plain text, so a model slip can never become a phishing link.
const LINK_HOSTS = [/(^|\.)shreekumarb\.vercel\.app$/, /(^|\.)linkedin\.com$/, /(^|\.)github\.com$/, /(^|\.)npmjs\.com$/, /^bsrikumar855-dot\.github\.io$/];

function safeHref(href: string): { href: string; external: boolean } | null {
  if (href.startsWith("/") && !href.startsWith("//")) return { href, external: false };
  try {
    const u = new URL(href);
    if (u.protocol !== "https:" || !LINK_HOSTS.some((re) => re.test(u.hostname))) return null;
    if (/(^|\.)shreekumarb\.vercel\.app$/.test(u.hostname)) return { href: u.pathname + u.search + u.hash, external: false };
    return { href: u.toString(), external: true };
  } catch {
    return null;
  }
}

/** **bold**, `code` and [text](url), as React nodes (never as raw HTML). */
function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = `${keyBase}-${i++}`;
    if (m[1] !== undefined) out.push(<strong key={key} className="font-semibold text-foreground">{m[1]}</strong>);
    else if (m[2] !== undefined) out.push(<code key={key} className="rounded bg-muted px-1 py-0.5 text-[0.85em]">{m[2]}</code>);
    else {
      const safe = safeHref(m[4]);
      out.push(
        safe ? (
          <a key={key} href={safe.href} {...(safe.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="font-medium text-foreground underline underline-offset-2 hover:text-brand">
            {m[3]}
          </a>
        ) : (
          m[3]
        ),
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function MarkdownLite({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/);
  return (
    <>
      {blocks.map((block, bi) => {
        const lines = block.split("\n").filter((l) => l.trim());
        if (lines.length && lines.every((l) => /^\s*[-*•]\s+/.test(l))) {
          return (
            <ul key={bi} className="my-1 list-disc space-y-1 pl-5">
              {lines.map((l, li) => (
                <li key={li}>{inline(l.replace(/^\s*[-*•]\s+/, ""), `${bi}-${li}`)}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={bi} className="my-1 first:mt-0 last:mb-0">
            {lines.map((l, li) => (
              <span key={li}>
                {li > 0 && <br />}
                {inline(l, `${bi}-${li}`)}
              </span>
            ))}
          </p>
        );
      })}
    </>
  );
}
