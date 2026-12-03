import type { MetadataRoute } from "next";
import { PROJECTS, projectHref } from "@/data/projects";
import { SITE_URL } from "@/data/site";

export const dynamic = "force-static";

// Build date. These pages are regenerated on every deploy.
const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified },
    { url: `${SITE_URL}/about.html`, lastModified },
    ...[...PROJECTS].sort((a, b) => a.slug.localeCompare(b.slug)).map((p) => ({ url: `${SITE_URL}${projectHref(p.slug)}`, lastModified })),
  ];
}
