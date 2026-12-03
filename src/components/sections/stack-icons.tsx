import {
  siClaude, siDocker, siExpress, siFastapi, siFastify, siFigma, siFirebase, siGit, siGithubactions, siGooglecloud, siGooglegemini,
  siMongodb, siNextdotjs, siNodedotjs, siNpm, siPostgresql, siPython, siReact, siShadcnui, siSqlite, siSupabase, siTailwindcss, siTypescript,
} from "simple-icons";

type Icon = { path: string; title: string };

// Brand marks from simple-icons (CC0), drawn in the text colour. Items without a mark (LLMs, RAG, OCR…) show text only.
const ICONS: Record<string, Icon> = {
  Python: siPython,
  TypeScript: siTypescript,
  "Next.js": siNextdotjs,
  React: siReact,
  "Tailwind CSS": siTailwindcss,
  "shadcn/ui": siShadcnui,
  Figma: siFigma,
  "Node.js": siNodedotjs,
  FastAPI: siFastapi,
  Fastify: siFastify,
  Express: siExpress,
  PostgreSQL: siPostgresql,
  Supabase: siSupabase,
  MongoDB: siMongodb,
  SQLite: siSqlite,
  Firestore: siFirebase,
  "Gemini API": siGooglegemini,
  "Claude Code": siClaude,
  Git: siGit,
  "GitHub Actions": siGithubactions,
  npm: siNpm,
  "Docker Compose": siDocker,
  "Cloud Run": siGooglecloud,
};

export const stackIcon = (name: string): Icon | undefined => ICONS[name];
