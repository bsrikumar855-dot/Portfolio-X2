import { CERTIFICATIONS, DATA, FAQ, IDENTITY, PROFILE_IMAGE, SITE_URL, SOCIAL } from "@/data/site";
import type { Project } from "@/data/projects";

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
  knowsAbout: ["AI engineering", "LLM applications", "RAG", "OCR", "Agentic systems", "AI orchestration", "Loop engineering", "Graph engineering", "Python", "FastAPI", "Node.js", "Next.js", "TypeScript"],
});

export const faqLd = () => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const breadcrumbLd = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
});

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
