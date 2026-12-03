import raw from "./projects.json";

export type DiagramStep = { name: string; note: string; kind: "" | "llm" | "core" };
export type Section = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  diagram?: { caption: string; steps: DiagramStep[] };
};
export type Project = {
  slug: string;
  index: number;
  title: string;
  cat: string;
  status: string;
  summary: string;
  tech: string[];
  role?: string;
  team?: string;
  principle?: string;
  video?: string;
  /** Art is already 16:9 (most art is square). */
  artWide?: boolean;
  metrics: { value: string; label: string }[];
  links: { label: string; href: string }[];
  sections: Section[];
  related: string[];
};

// Content is exported from the original generator (tools/build_projects.py, now retired).
export const PROJECTS = raw as unknown as Project[];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);

/** Public URL of a project page. The `.html` form is the canonical, already-indexed URL. */
export const projectHref = (slug: string) => `/projects/${slug}.html`;

export const projectArt = (p: Project) => `/assets/img/ph-proj-${p.index}-base.svg?v=6`;
