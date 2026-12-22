import { PROJECTS, projectHref, type Project } from "@/data/projects";
import { CERTIFICATIONS, DATA, EXPERIENCE, FAQ, FOCUS, IDENTITY, RESUME, SITE_URL, SKILLSETS, SOCIAL, STACK } from "@/data/site";
import { formatDate, getPosts, postHref } from "@/lib/blog";

export const dynamic = "force-static";

/**
 * llms-full.txt: the whole site as one Markdown document, for answer engines and AI agents that want the full text
 * in a single fetch instead of crawling every page. Built from the same data and posts as the pages, so it cannot
 * drift. (The short index is /llms.txt.) No email address or phone number appears here, by design.
 */
function projectMarkdown(p: Project): string[] {
  const out = [`### ${p.title}`, "", `URL: ${SITE_URL}${projectHref(p.slug)}`, `Category: ${p.cat}`, `Status: ${p.status}`];
  if (p.role) out.push(`Role: ${p.role}`);
  if (p.team) out.push(`Team: ${p.team}`);
  out.push(`Tech: ${p.tech.join(", ")}`, "", p.summary, "");
  if (p.principle) out.push(`> ${p.principle}`, "");
  if (p.metrics.length) out.push(...p.metrics.map((m) => `- ${m.value}: ${m.label}`), "");
  for (const s of p.sections) {
    out.push(`#### ${s.title}`, "");
    for (const t of s.paragraphs ?? []) out.push(t, "");
    if (s.bullets?.length) out.push(...s.bullets.map((b) => `- ${b}`), "");
    if (s.diagram) out.push(`${s.diagram.caption}:`, ...s.diagram.steps.map((st, i) => `${i + 1}. ${st.name}: ${st.note}`), "");
  }
  if (p.links.length) out.push("Links:", ...p.links.map((l) => `- [${l.label}](${l.href})`), "");
  return out;
}

export function GET() {
  const posts = getPosts();
  const edu = DATA.education[0];
  const lines: string[] = [
    `# ${DATA.name}`,
    "",
    `> ${IDENTITY}`,
    "",
    "This file is the full text of https://shreekumarb.vercel.app in Markdown. A shorter index is at /llms.txt.",
    "",
    "## About",
    "",
    ...DATA.about.flatMap((t) => [t, ""]),
    `Location: ${DATA.location}`,
    `Roles: ${DATA.roles.join(", ")}`,
    "",
    "## Frequently asked questions",
    "",
    ...FAQ.flatMap((f) => [`**${f.q}**`, f.a, ""]),
    "## Projects",
    "",
    `${PROJECTS.length} projects. Index page: ${SITE_URL}/projects`,
    "",
    ...[...PROJECTS].sort((a, b) => a.index - b.index).flatMap(projectMarkdown),
    "## Skills I have built",
    "",
    ...SKILLSETS.flatMap((k) => [
      `### ${k.name}`,
      "",
      `${k.tagline} ${k.what}`,
      "",
      `${k.stepsTitle}:`,
      ...k.steps.map((s, i) => `${i + 1}. ${s.name}: ${s.note}`),
      "",
      ...k.proof.map((x) => `- ${x.value}: ${x.label}`),
      "",
      `Limits: ${k.limit}`,
      "",
      ...k.links.map((l) => `- [${l.label}](${l.href})`),
      "",
    ]),
    "## What I am working on now",
    "",
    ...FOCUS.flatMap((f) => [`### ${f.title} (${f.status})`, "", f.what, "", ...f.how.map((h) => `- ${h}`), "", `Seen in: ${f.seenIn}`, ""]),
    "## Wins and finals",
    "",
    ...DATA.achievements.map((a) => `- **${a.title}**, ${a.win}. ${a.description}`),
    "",
    "## Stack",
    "",
    ...STACK.map((g) => `- **${g.name}:** ${g.items.join(", ")}`),
    "",
    "## Experience",
    "",
    ...EXPERIENCE.flatMap((x) => [
      `- ${x.role}, ${x.company}${x.kind ? ` (${x.kind.toLowerCase()})` : ""}${x.start ? `, ${x.start}` : ""}${x.current ? ", current" : ""}`,
      ...(x.points ?? []).map((t) => `  - ${t}`),
      ...(x.href ? [`  - Proof: ${x.href}`] : []),
    ]),
    "",
    "## Education",
    "",
    `${edu.degree}, ${edu.school}, ${edu.place} (${edu.end.toLowerCase()}). CGPA ${edu.cgpa}.`,
    "",
    "## Certifications",
    "",
    ...CERTIFICATIONS.map((c) => `- ${c.title}, ${c.issuer}, ${c.issued}`),
    "",
  ];

  if (posts.length) {
    lines.push("## Blog", "", `Index: ${SITE_URL}/blog. RSS: ${SITE_URL}/rss.xml`, "");
    for (const p of posts) {
      lines.push(`### ${p.title}`, "", `URL: ${SITE_URL}${postHref(p.slug)}`, `Published: ${formatDate(p.date)}`, p.tags.length ? `Tags: ${p.tags.join(", ")}` : "", "", p.body, "");
    }
  }

  lines.push(
    "## Links",
    "",
    `- [GitHub](${SOCIAL.github})`,
    `- [LinkedIn](${SOCIAL.linkedin})`,
    `- [DriftCheck on npm](${SOCIAL.npm})`,
    `- [Résumé (PDF)](${SITE_URL}${RESUME})`,
    "",
  );

  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
