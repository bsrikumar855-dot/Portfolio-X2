import type { MetadataRoute } from "next";
import { PROJECTS, projectHref } from "@/data/projects";
import { SITE_URL } from "@/data/site";
import { getPosts, postHref } from "@/lib/blog";

export const dynamic = "force-static";

const day = (iso: string) => new Date(`${iso}T00:00:00Z`);

/**
 * `lastModified` is only set where it is true: blog posts carry their real publish or update date. Pages with no
 * tracked edit date leave it out, because a made-up "changed today" on every build teaches crawlers to ignore it.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const newest = posts.map((p) => p.updated ?? p.date).sort().at(-1);
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/about.html` },
    { url: `${SITE_URL}/projects` },
    { url: `${SITE_URL}/blog`, ...(newest ? { lastModified: day(newest) } : {}) },
    ...posts.map((p) => ({ url: `${SITE_URL}${postHref(p.slug)}`, lastModified: day(p.updated ?? p.date) })),
    ...[...PROJECTS].sort((a, b) => a.slug.localeCompare(b.slug)).map((p) => ({ url: `${SITE_URL}${projectHref(p.slug)}` })),
  ];
}
