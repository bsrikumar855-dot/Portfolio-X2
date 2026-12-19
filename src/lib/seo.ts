import { CERTIFICATIONS, DATA, IDENTITY, OG_IMAGE, PROFILE_IMAGE, SITE_URL, SOCIAL } from "@/data/site";
import type { Project } from "@/data/projects";
import { postHref, type Post } from "@/lib/blog";

export const personLd = (page = SITE_URL + "/") => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: DATA.name,
  alternateName: ["Shreekumar", "B Shreekumar"],
  url: SITE_URL + "/",
  mainEntityOfPage: page,
  image: PROFILE_IMAGE,
  description: IDENTITY,
  jobTitle: "AI Engineer and Full-System Builder",
  address: { "@type": "PostalAddress", addressLocality: "Coimbatore", addressCountry: "IN" },
  hasCredential: CERTIFICATIONS.map((c) => ({
    "@type": "EducationalOccupationalCredential",
    name: c.title,
    credentialCategory: "certificate",
    recognizedBy: { "@type": "Organization", name: c.issuer },
  })),
  alumniOf: { "@type": "CollegeOrUniversity", name: "Sri Shakthi Institute of Engineering and Technology" },
  sameAs: [SOCIAL.linkedin, SOCIAL.github, SOCIAL.npm],
  knowsAbout: ["AI engineering", "LLM applications", "RAG", "OCR", "Agentic systems", "AI orchestration", "Loop engineering", "Graph engineering", "Python", "TypeScript", "JavaScript", "SQL", "FastAPI", "Flask", "Django", "Node.js", "Next.js"],
});

export const breadcrumbLd = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
});

const author = { "@type": "Person", name: DATA.name, url: SITE_URL + "/" };

export const blogLd = (posts: Post[]) => ({
  "@context": "https://schema.org",
  "@type": "Blog",
  name: `${DATA.name}'s blog`,
  url: `${SITE_URL}/blog`,
  author,
  blogPost: posts.map((p) => ({
    "@type": "BlogPosting",
    headline: p.title,
    url: `${SITE_URL}${postHref(p.slug)}`,
    datePublished: p.date,
  })),
});

export const blogPostLd = (p: Post) => {
  const url = `${SITE_URL}${postHref(p.slug)}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    url,
    mainEntityOfPage: url,
    datePublished: p.date,
    dateModified: p.updated ?? p.date,
    image: OG_IMAGE,
    author,
    keywords: p.tags.join(", "),
    wordCount: p.body.split(/\s+/).filter(Boolean).length,
  };
};

export const projectLd = (p: Project) => {
  const url = `${SITE_URL}/projects/${p.slug}.html`;
  const hasRepo = p.links.some((l) => l.href.includes("github.com"));
  return {
    "@context": "https://schema.org",
    "@type": hasRepo ? "SoftwareSourceCode" : "CreativeWork",
    name: p.title,
    description: p.summary,
    url,
    mainEntityOfPage: url,
    author: { "@type": "Person", name: DATA.name, url: SITE_URL + "/" },
    keywords: p.tech.join(", "),
  };
};
