import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import BlurFade from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";
import { OG_IMAGE, SITE_URL } from "@/data/site";
import { formatDate, getPosts, postHref } from "@/lib/blog";
import { blogLd, breadcrumbLd } from "@/lib/seo";

const TITLE = "Blog - Shreekumar B";
const DESCRIPTION =
  "Notes on shipping AI agents and products: guardrails, deterministic trust boundaries and test-enforced quality.";
const URL = `${SITE_URL}/blog`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL, types: { "application/rss+xml": `${SITE_URL}/rss.xml` } },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: "website", images: [{ url: OG_IMAGE, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

export default function BlogPage() {
  const posts = getPosts();
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-12">
      <JsonLd data={blogLd(posts)} />
      <JsonLd data={breadcrumbLd([{ name: "Home", url: SITE_URL + "/" }, { name: "Blog", url: URL }])} />

      <header className="flex flex-col gap-6">
        <BlurFade inView={false}>
          <Badge variant="outline" className="border-brand/40 text-brand">Blog</Badge>
        </BlurFade>
        <BlurFade inView={false} delay={0.08} duration={0.8}>
          <h1 className="text-5xl font-bold tracking-tighter sm:text-7xl">
            Notes from the <span className="font-serif font-normal italic text-brand">build</span>
          </h1>
        </BlurFade>
        <BlurFade inView={false} delay={0.16}>
          <p className="text-pretty text-xl/relaxed text-muted-foreground sm:text-2xl/relaxed">{DESCRIPTION}</p>
        </BlurFade>
        <BlurFade inView={false} delay={0.2}>
          <a href="/rss.xml" className="text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-brand hover:underline">
            Subscribe with RSS
          </a>
        </BlurFade>
      </header>

      {posts.length === 0 ? (
        <BlurFade inView={false} delay={0.24}>
          <p className="rounded-2xl border border-dashed border-border p-8 text-muted-foreground">The first post is on its way.</p>
        </BlurFade>
      ) : (
        <ul className="flex flex-col">
          {posts.map((p, i) => (
            <li key={p.slug}>
              <BlurFade inView={false} delay={0.24 + i * 0.06}>
                <Link
                  href={postHref(p.slug)}
                  className="group flex flex-col gap-3 border-t border-border py-8 transition-colors hover:border-brand/50"
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs uppercase tracking-widest text-muted-foreground">
                    <time dateTime={p.date}>{formatDate(p.date)}</time>
                    <span aria-hidden>·</span>
                    <span>{p.minutes} min read</span>
                    {p.draft && <Badge variant="outline" className="h-5 px-2 text-[10px]">Draft</Badge>}
                  </div>
                  <h2 className="flex items-start justify-between gap-4 text-balance text-2xl font-bold tracking-tight transition-colors group-hover:text-brand sm:text-3xl">
                    {p.title}
                    <ArrowUpRight className="mt-1.5 size-6 flex-none text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" aria-hidden />
                  </h2>
                  <p className="text-pretty text-lg/relaxed text-muted-foreground">{p.description}</p>
                  {p.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <Badge key={t} variant="outline" className="h-6 px-2.5 text-xs font-medium">{t}</Badge>
                      ))}
                    </div>
                  )}
                </Link>
              </BlurFade>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
