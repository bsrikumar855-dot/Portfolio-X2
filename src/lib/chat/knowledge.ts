import { PROJECTS, projectHref } from "@/data/projects";
import { CERTIFICATIONS, DATA, EXPERIENCE, FAQ, FOCUS, IDENTITY, RESUME, SITE_URL, SKILLSETS, SOCIAL, STACK } from "@/data/site";

/**
 * Everything the assistant is allowed to know. It is built from the same data files that drive the site,
 * so the chatbot can never say something the site does not. The email address is deliberately left out:
 * visitors are pointed to LinkedIn and the "Email me" button instead.
 */
export function buildKnowledge(): string {
  const out: string[] = [];
  const add = (...lines: string[]) => out.push(...lines);

  add("## Who", IDENTITY, DATA.description, "");
  add("## About", ...DATA.about.map((t) => `- ${t}`), "");
  add(
    "## Experience",
    ...EXPERIENCE.map((x) => `- ${x.role}, ${x.company}${x.kind ? ` (${x.kind.toLowerCase()})` : ""}${x.start ? (x.current ? `, since ${x.start}` : `, ${x.start}`) : ""}${x.current ? " (current)" : ""}${x.mode ? `, ${x.mode.toLowerCase()}` : ""}${x.tags?.length ? `. ${x.tags.join(", ")}` : ""}${x.points?.length ? `. ${x.points.join(" ")}` : ""}${x.href ? ` Proof: ${x.href}` : ""}`),
    "",
  );
  add("## Education (only mention if the visitor asks about education, experience level or availability)", ...DATA.education.map((e) => `- ${e.degree}, ${e.school}, ${e.place}. ${e.end}. CGPA ${e.cgpa}.`), "");

  add("## Certifications (a selection; the full list is on LinkedIn)", ...CERTIFICATIONS.map((c) => `- ${c.title}, ${c.issuer}, ${c.issued}`), "");

  add("## Wins and hackathons", ...DATA.achievements.map((a) => `- ${a.title}: ${a.win}. ${a.description}`), "");

  add("## Skills he has built (open source, Claude Code)");
  for (const k of SKILLSETS) {
    add(`### ${k.name}: ${k.tagline}`, k.what);
    add(...k.steps.map((s) => `- ${s.name}: ${s.note}`));
    add(`Key numbers: ${k.proof.map((p) => `${p.value} ${p.label}`).join("; ")}.`, k.limit, `Links: ${k.links.map((l) => `${l.label} ${l.href}`).join(", ")}`, "");
  }

  add("## What he is working on now");
  for (const f of FOCUS) add(`### ${f.title} (${f.status})`, f.what, ...f.how.map((h) => `- ${h}`), `In his work: ${f.seenIn}`, "");

  add("## Tech stack", ...STACK.map((g) => `${g.name}: ${g.items.join(", ")}.`), "");

  add(`## Projects (${PROJECTS.length}; the home page features PRYSM Engine, UNBLUFF, GradeMIND and Bhoomi)`);
  for (const p of PROJECTS) {
    add(`### ${p.title} (${p.cat}; ${p.status})`, `Page: ${SITE_URL}${projectHref(p.slug)}`, p.summary);
    if (p.role) add(`Role: ${p.role}`);
    if (p.principle) add(`Principle: ${p.principle}`);
    if (p.tech.length) add(`Tech: ${p.tech.join(", ")}`);
    if (p.metrics.length) add(`Numbers: ${p.metrics.map((m) => `${m.value} ${m.label}`).join("; ")}`);
    for (const s of p.sections) {
      if (s.paragraphs?.length) add(`${s.title}: ${s.paragraphs.join(" ")}`);
      if (s.bullets?.length) add(`${s.title}:`, ...s.bullets.map((b) => `- ${b}`));
      if (s.diagram) add(`${s.title} flow: ${s.diagram.steps.map((st) => `${st.name} (${st.note})`).join(" -> ")}`);
    }
    if (p.links.length) add(`Links: ${p.links.map((l) => `${l.label} ${l.href}`).join(", ")}`);
    add("");
  }

  add("## FAQ", ...FAQ.map((f) => `Q: ${f.q}\nA: ${f.a}`), "");
  add(
    "## Where to find him",
    `Site: ${SITE_URL}`,
    `GitHub: ${SOCIAL.github}`,
    `LinkedIn: ${SOCIAL.linkedin}`,
    `npm (DriftCheck): ${SOCIAL.npm}`,
    `Résumé (PDF): ${SITE_URL}${RESUME}`,
    "Email: the Email me button at the bottom of the home page, or the mail icon in the bottom navigation.",
  );

  return out.join("\n");
}
