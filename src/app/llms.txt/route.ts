import { PROJECTS, projectHref } from "@/data/projects";
import { CERTIFICATIONS, EXPERIENCE, FOCUS, IDENTITY, RESUME, SITE_URL, SKILLSETS, SOCIAL } from "@/data/site";
import { getPosts, postHref } from "@/lib/blog";

export const dynamic = "force-static";

// llms.txt (https://llmstxt.org), built from the same data as the site so it cannot drift.
export function GET() {
  const posts = getPosts();
  const lines = [
    "# Shreekumar B",
    "",
    `> ${IDENTITY} He keeps the LLM out of the decisions that have to be right. His work spans AI compliance, developer tooling, interview readiness and agriculture.`,
    "",
    "## Main pages",
    "",
    `- [About Shreekumar B](${SITE_URL}/about.html): who he is, what he builds, selected projects, education and links`,
    `- [Home](${SITE_URL}/): portfolio overview, featured projects, skills, wins, stack, education and certifications`,
    `- [All projects](${SITE_URL}/projects): index of every project with a full case study`,
    `- [Full text of this site](${SITE_URL}/llms-full.txt): everything above in one Markdown file`,
    "",
    ...(posts.length
      ? [
          "## Blog",
          "",
          `- [Blog index](${SITE_URL}/blog): notes on shipping AI agents and products (RSS: ${SITE_URL}/rss.xml)`,
          ...posts.map((p) => `- [${p.title}](${SITE_URL}${postHref(p.slug)}): ${p.description}`),
          "",
        ]
      : []),
    "## Projects",
    "",
    ...[...PROJECTS].sort((a, b) => a.slug.localeCompare(b.slug)).map((p) => `- [${p.title}](${SITE_URL}${projectHref(p.slug)}): ${p.summary}`),
    "",
    "## Skills",
    "",
    ...SKILLSETS.map((k) => `- [${k.name}](${k.links[k.links.length - 1].href}): ${k.tagline} ${k.what}`),
    "",
    "## Currently working on",
    "",
    ...FOCUS.map((f) => `- ${f.title} (${f.status}): ${f.what}`),
    "",
    "## Experience",
    "",
    ...EXPERIENCE.map((x) => `- ${x.role}, ${x.company}${x.current ? " (current)" : ""}`),
    "",
    "## Certifications",
    "",
    ...CERTIFICATIONS.map((c) => `- ${c.title}, ${c.issuer}, ${c.issued}`),
    "",
    "## Optional",
    "",
    `- [Résumé (PDF)](${SITE_URL}${RESUME}): résumé`,
    `- [GitHub](${SOCIAL.github}): source repositories`,
    `- [LinkedIn](${SOCIAL.linkedin}): professional profile`,
    `- [DriftCheck on npm](${SOCIAL.npm}): published CLI`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
