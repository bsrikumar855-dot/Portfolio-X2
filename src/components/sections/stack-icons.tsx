import {
  siAndroid, siClaude, siDjango, siDocker, siExpress, siFastapi, siFastify, siFigma, siFirebase, siFlask, siFlutter, siGit, siGithubactions,
  siGooglecloud, siGooglegemini, siJavascript, siModelcontextprotocol, siMongodb, siNextdotjs, siNodedotjs, siNpm, siPandas, siPostgresql,
  siPytest, siPython, siPytorch, siReact, siShadcnui, siSqlite, siSupabase, siTailwindcss, siTensorflow, siTypescript, siVitest,
} from "simple-icons";

type Icon = { path: string; title: string };

// Brand marks from simple-icons (CC0), drawn in the text colour. Items without a mark (LLMs, RAG, OCR, Java, SQL…) show text only.
const ICONS: Record<string, Icon> = {
  Python: siPython,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  MCP: siModelcontextprotocol,
  PyTorch: siPytorch,
  TensorFlow: siTensorflow,
  pandas: siPandas,
  Android: siAndroid,
  Flutter: siFlutter,
  Flask: siFlask,
  Django: siDjango,
  pytest: siPytest,
  Vitest: siVitest,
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
