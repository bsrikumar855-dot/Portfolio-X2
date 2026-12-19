import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Prose } from "@/components/blog/prose";
import { JsonLd } from "@/components/json-ld";
import BlurFade from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";
import { DATA, SITE_URL, SOCIAL } from "@/data/site";
import { formatDate, getPost, getPosts, postHref } from "@/lib/blog";
import { blogPostLd, breadcrumbLd, ogImageFor } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const title = `${p.title} - Shreekumar B`;
  const url = `${SITE_URL}${postHref(slug)}`;
  const image = ogImageFor("blog", slug);
  return {
    title: { absolute: title },
    description: p.description,
    authors: [{ name: DATA.name, url: SITE_URL + "/" }],
    alternates: { canonical: url, types: { "application/rss+xml": `${SITE_URL}/rss.xml` } },
    // Only a draft overrides the site-wide robots setting (a key set to undefined would wipe it out)
    ...(p.draft ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      title,
      description: p.description,
      url,
      type: "article",
      publishedTime: p.date,
      modifiedTime: p.updated ?? p.date,
      authors: [DATA.name],
      tags: p.tags,
      images: [{ url: image, width: 1200, height: 630, alt: p.title }],
    },
    twitter: { card: "summary_large_image", title, description: p.description, images: [image] },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();

  const posts = getPosts();
  const i = posts.findIndex((x) => x.slug === slug);
  // Newest first: the "next" read is the older post.
  const older = posts[i + 1];
  const newer = posts[i - 1];

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-12">
      <JsonLd data={blogPostLd(p)} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: SITE_URL + "/" },
          { name: "Blog", url: SITE_URL + "/blog" },
          { name: p.title, url: `${SITE_URL}${postHref(slug)}` },
        ])}
      />

      <header className="flex flex-col gap-6">
        <BlurFade inView={false}>
          <Link href="/blog" className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-brand">
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden />
            All posts
          </Link>
        </BlurFade>
        <BlurFade inView={false} delay={0.06}>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs uppercase tracking-widest text-muted-foreground">
            <time dateTime={p.date}>{formatDate(p.date)}</time>
            <span aria-hidden>·</span>
            <span>{p.minutes} min read</span>
            {p.draft && <Badge variant="outline" className="h-5 px-2 text-[10px]">Draft</Badge>}
          </div>
        </BlurFade>
        <BlurFade inView={false} delay={0.1} duration={0.8}>
          <h1 className="text-balance text-4xl font-bold tracking-tighter sm:text-6xl">{p.title}</h1>
        </BlurFade>
        <BlurFade inView={false} delay={0.16}>
          <p className="text-pretty text-xl/relaxed text-muted-foreground">{p.description}</p>
        </BlurFade>
        {p.tags.length > 0 && (
          <BlurFade inView={false} delay={0.2} className="flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <Badge key={t} variant="outline" className="h-7 px-3 text-xs font-medium">{t}</Badge>
            ))}
          </BlurFade>
        )}
      </header>

      <BlurFade inView={false} delay={0.24}>
        <article className="border-t border-border pt-10">
          <Prose>{p.body}</Prose>
          {p.updated && p.updated !== p.date && (
            <p className="mt-10 text-sm text-muted-foreground">Updated {formatDate(p.updated)}.</p>
          )}
        </article>
      </BlurFade>

      {(newer || older) && (
        <nav aria-label="More posts" className="grid gap-4 sm:grid-cols-2">
          {older && (
            <Link href={postHref(older.slug)} className="group flex flex-col gap-2 rounded-3xl border border-border bg-card/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 sm:col-start-1">
              <span className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
                <ArrowLeft className="size-3.5" aria-hidden /> Older
              </span>
              <span className="text-balance text-lg font-semibold tracking-tight">{older.title}</span>
            </Link>
          )}
          {newer && (
            <Link href={postHref(newer.slug)} className="group flex flex-col gap-2 rounded-3xl border border-border bg-card/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 sm:col-start-2 sm:text-right">
              <span className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground sm:justify-end">
                Newer <ArrowRight className="size-3.5" aria-hidden />
              </span>
              <span className="text-balance text-lg font-semibold tracking-tight">{newer.title}</span>
            </Link>
          )}
        </nav>
      )}

      <p className="text-center text-sm text-muted-foreground">
        By <Link href="/about.html" className="font-medium text-foreground underline-offset-4 hover:text-brand hover:underline">{DATA.name}</Link>
        {" · "}
        <a href={`${SOCIAL.email}?subject=${encodeURIComponent(`About "${p.title}"`)}`} className="underline-offset-4 hover:text-brand hover:underline">Reply by email</a>
      </p>
    </main>
  );
}
