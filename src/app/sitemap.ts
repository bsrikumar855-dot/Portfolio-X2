import type { MetadataRoute } from "next";
import { PROJECTS, projectHref } from "@/data/projects";
import { SITE_URL } from "@/data/site";
import { getPosts, postHref } from "@/lib/blog";

export const dynamic = "force-static";

// Build date. These pages are regenerated on every deploy.
const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified },
    { url: `${SITE_URL}/about.html`, lastModified },
    { url: `${SITE_URL}/blog`, lastModified },
    ...getPosts().map((p) => ({ url: `${SITE_URL}${postHref(p.slug)}`, lastModified: new Date(`${p.updated ?? p.date}T00:00:00Z`) })),
    ...[...PROJECTS].sort((a, b) => a.slug.localeCompare(b.slug)).map((p) => ({ url: `${SITE_URL}${projectHref(p.slug)}`, lastModified })),
  ];
}
