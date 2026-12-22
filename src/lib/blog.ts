import fs from "node:fs";
import path from "node:path";

/**
 * Blog posts live in content/blog/<slug>.md as Markdown with a small frontmatter block:
 *
 *   ---
 *   title: Post title
 *   description: One or two sentences, used for the card, search results and sharing.
 *   date: 2026-12-19
 *   updated: 2026-12-20      (optional)
 *   tags: [AI agents, Guardrails]
 *   draft: true              (optional: hidden from the production build)
 *   ---
 *
 * Everything is read at build time, so the blog pages are fully static. A malformed post fails the
 * build with the file name instead of quietly disappearing from the site.
 */

export type Post = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  updated?: string;
  tags: string[];
  draft: boolean;
  body: string;
  minutes: number;
};

const DIR = path.join(process.cwd(), "content", "blog");
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const fail = (file: string, why: string): never => {
  throw new Error(`Blog post "${file}": ${why}`);
};

function unquote(v: string): string {
  const t = v.trim();
  const q = t[0];
  return (q === '"' || q === "'") && t.endsWith(q) && t.length >= 2 ? t.slice(1, -1) : t;
}

function parseFrontmatter(file: string, raw: string): { data: Record<string, string>; body: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw.replace(/^\uFEFF/, ""));
  if (!m) return fail(file, "missing the --- frontmatter block at the top");
  const data: Record<string, string> = {};
  for (const line of m[1].split(/\r?\n/)) {
    if (!line.trim() || line.trimStart().startsWith("#")) continue;
    const i = line.indexOf(":");
    if (i < 1) return fail(file, `cannot read frontmatter line "${line}"`);
    data[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { data, body: m[2].trim() };
}

function validDate(file: string, field: string, v: string): string {
  if (!ISO_DATE.test(v) || Number.isNaN(Date.parse(v))) fail(file, `${field} must look like 2026-12-19, got "${v}"`);
  return v;
}

function parseTags(v: string | undefined): string[] {
  if (!v) return [];
  const inner = v.trim().replace(/^\[/, "").replace(/\]$/, "");
  return inner.split(",").map((t) => unquote(t)).filter(Boolean);
}

function readPost(fileName: string): Post {
  const slug = fileName.replace(/\.md$/, "");
  if (!SLUG.test(slug)) fail(fileName, "the file name must be lowercase words joined by hyphens, like my-post.md");
  const { data, body } = parseFrontmatter(fileName, fs.readFileSync(path.join(DIR, fileName), "utf8"));
  const title = unquote(data.title ?? "");
  const description = unquote(data.description ?? "");
  if (!title) fail(fileName, "title is required");
  if (!description) fail(fileName, "description is required");
  if (!body) fail(fileName, "the post has no body");
  const date = validDate(fileName, "date", unquote(data.date ?? ""));
  const updated = data.updated ? validDate(fileName, "updated", unquote(data.updated)) : undefined;
  const words = body.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title,
    description,
    date,
    updated,
    tags: parseTags(data.tags),
    draft: unquote(data.draft ?? "") === "true",
    body,
    minutes: Math.max(1, Math.round(words / 220)),
  };
}

let cache: Post[] | undefined;

/** All published posts, newest first. Drafts show in `next dev` and are left out of production builds. */
export function getPosts(): Post[] {
  if (cache) return cache;
  const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith(".md")) : [];
  const showDrafts = process.env.NODE_ENV !== "production";
  cache = files
    .map(readPost)
    .filter((p) => showDrafts || !p.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
  return cache;
}

export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug);

export const postHref = (slug: string) => `/blog/${slug}`;

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
