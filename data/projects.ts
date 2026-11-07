// Selected Work: exactly these five, in this order. To change the list, edit only this file.

export type DiagramKind = "llm" | "core";
export type DiagramStep = { label: string; note?: string; kind?: DiagramKind };

export type Section = {
  paragraphs?: readonly string[];
  bullets?: readonly string[];
  diagram?: { caption: string; steps: readonly DiagramStep[] };
  todo?: string;
};

export type SectionKey =
  | "context"
  | "approach"
  | "system"
  | "build"
  | "challenges"
  | "result"
  | "learnings";

export type Project = {
  slug: string;
  title: string;
  category: string;
  role: string;
  team?: string;
  description: string;
  technologies: readonly string[];
  /** Path under /public. null renders the labelled placeholder. */
  image: string | null;
  featured: boolean;
  status: string;
  principle?: string;
  metrics: readonly { label: string; value: string }[];
  links: readonly { label: string; href: string }[];
  sections: Record<SectionKey, Section>;
};

export const chapters: readonly { key: SectionKey; label: string }[] = [
  { key: "context", label: "Context" },
  { key: "approach", label: "Approach" },
  { key: "system", label: "System" },
  { key: "build", label: "Build" },
  { key: "challenges", label: "Challenges" },
  { key: "result", label: "Result" },
  { key: "learnings", label: "Learnings" },
];

export const projects: readonly Project[] = [
  {
    slug: "unbluff",
    title: "UNBLUFF",
    category: "AI / Education",
    role: "Builder",
    description: "A mock placement interviewer that checks every claim on a resume against a target role and shows what the student can defend.",
    technologies: ["Gemini API", "TypeScript", "React", "Express", "Firestore", "Cloud Run"],
    image: null,
    featured: true,
    status: "Working build · live Gemini grading",
    principle: "Your resume says you're ready. Let's prove it.",
    metrics: [
      { label: "Backend tests", value: "1,168" },
      { label: "Interrogation levels per claim", value: "3" },
    ],
    links: [],
    sections: {
      context: {
        paragraphs: [
          "A student needs to know what to prepare, where they stand, what to improve and how to prepare. A resume full of claims says nothing about which of them the student can actually defend in an interview.",
          "UNBLUFF turns the resume into a list of verifiable claims for a chosen role, then interrogates each one.",
        ],
      },
      approach: {
        paragraphs: [
          "Every claim is probed on three levels: what you built, how it works, and why, including when not to use it. One follow-up is allowed per level when an answer is too vague. Each claim ends Defended, Shaky, Bluff or Honest gap.",
          "The LLM only returns per-criterion booleans plus quotes. A criterion counts only if its quote is a verbatim substring of the student's answer. Everything else is plain, unit-tested code, so the same answers always get the same score.",
        ],
      },
      system: {
        paragraphs: ["The model grades against criteria and quotes evidence. Code decides pass or fail, verdicts, readiness and priorities."],
        diagram: {
          caption: "The model quotes, the code decides",
          steps: [
            { label: "Resume to claims", note: "Claims mapped to the role's weighted skills; unclaimed required skills become blind spots" },
            { label: "Three-level interrogation", note: "What, how and why, with one follow-up per level", kind: "llm" },
            { label: "Evidence guard", note: "A criterion counts only if its quote is verbatim in the answer", kind: "core" },
            { label: "Deterministic scoring", note: "Verdicts, proficiency, readiness, coverage and priorities", kind: "core" },
            { label: "Fix tasks and retest", note: "A targeted task per weak claim, then a delayed fresh-scenario retest" },
          ],
        },
      },
      build: {
        bullets: [
          "Report with readiness (0 to 100), role coverage, a resume heatmap and per-skill states, each backed by verbatim quotes",
          "Top three priorities ranked by weight times one minus proficiency, with a root cause per weak claim and honest resume rewrites",
          "Root-cause diagnosis from a per-skill prerequisite list, kept only if it matches the list exactly, at no extra LLM call",
          "A 7-day plan, a 4-week roadmap preview and a delayed, interleaved retest that unlocks after two other claims",
          "Gemini through the official Google Gen AI SDK with structured output and a fallback model; Firestore, Cloud Run and Secret Manager implemented for deployment",
          "Strict request schemas, rate limits, prompt-injection defence and an accessible interface",
        ],
      },
      challenges: {
        bullets: [
          "Keeping the model from deciding the score. A fooled model still cannot pass a criterion, because the evidence guard checks the quote against the real answer.",
          "Proving improvement rather than memorisation. The retest is a new scenario, never a repeat, and records how many other claims came between.",
          "Keeping cost down: report output is cached per claim, calls are limited to two at a time, and a quota cooldown keeps the free tier usable.",
        ],
      },
      result: {
        paragraphs: [
          "A working build with live Gemini grading. The deterministic core has 100% line coverage, with 1,168 backend tests and 382 frontend tests passing at the latest run. Cloud deployment is implemented but not yet deployed.",
        ],
      },
      learnings: {
        paragraphs: ["Let the model gather evidence and let code make the judgement. That is what makes a score repeatable and defensible."],
      },
    },
  },
  {
    slug: "prysm",
    title: "PRYSM",
    category: "AI / Compliance",
    role: "Team Lead",
    team: "Team Ragnarok",
    description: "A continuous AI compliance operating system: an LLM gateway with a tamper-evident evidence trail.",
    technologies: ["Fastify", "Next.js", "FastAPI", "Postgres / RLS", "BullMQ"],
    image: null,
    featured: true,
    status: "Current build",
    principle: "Deterministic core, LLM language layer.",
    metrics: [
      { label: "Architecture decision records", value: "11" },
      { label: "Services in the M0 monorepo", value: "5" },
    ],
    links: [{ label: "GitHub", href: "https://github.com/bsrikumar855-dot/PRYSM" }],
    sections: {
      context: {
        paragraphs: [
          "PRYSM is a multi-tenant compliance platform, built by Team Ragnarok. It turns AI regulations into versioned controls and enforces them inline through an LLM gateway.",
          "It began as a GST, ROC and statutory audit-intelligence platform: FastAPI, React, Groq with LLaMA 3.3, an 18-point deterministic compliance rule engine, ChromaDB and ReportLab. The current version is the operating system that grew from it.",
        ],
      },
      approach: {
        paragraphs: [
          "Compliance cannot rest on a model's say-so, so the design rules are written down in 11 ADRs. LLM findings never close a control: a human has to confirm. Every obligation must cite exact source text, and code checks the citation. Tenant isolation is enforced twice, with Postgres RLS and in the application layer.",
        ],
      },
      system: {
        diagram: {
          caption: "How a control is enforced",
          steps: [
            { label: "Versioned controls", note: "AI regulations turned into controls, each citing exact source text", kind: "core" },
            { label: "LLM gateway", note: "Enforces controls inline on language-model calls", kind: "llm" },
            { label: "Human confirmation", note: "An LLM finding never closes a control on its own", kind: "core" },
            { label: "Hash-chained evidence trail", note: "Tamper-evident and verifiable offline", kind: "core" },
          ],
        },
      },
      build: {
        bullets: [
          "M0 monorepo: pnpm and Turbo with uv, five services, Drizzle and SQL migrations, Valkey, OpenTelemetry",
          "CI gates for wording rules and TODO tracking",
          "LLM gateway and hash-chained evidence trail",
          "11 ADRs recording the design rules",
          "First version: 18-point deterministic compliance rule engine on FastAPI, React, Groq/LLaMA 3.3, ChromaDB and ReportLab",
        ],
      },
      challenges: {
        bullets: [
          "Multi-tenant isolation that does not rest on one layer: Postgres RLS plus app-layer checks.",
          "Keeping LLM findings advisory. They never close a control without human confirmation.",
          "Making obligations checkable: each one must cite exact source text, and code verifies the citation.",
          "An evidence trail that can be verified offline, which is why it is hash-chained.",
        ],
      },
      result: {
        paragraphs: [
          "The M0 foundation is built: a five-service monorepo with migrations, Valkey, OpenTelemetry and CI gates, governed by 11 ADRs. The platform itself is still being architected.",
        ],
      },
      learnings: {
        paragraphs: ["Trust is an architecture decision. Deciding where the model may speak, and where it may not, comes first."],
      },
    },
  },
  {
    slug: "driftcheck",
    title: "DriftCheck",
    category: "Developer Tools / CLI",
    role: "Creator",
    description: "An open-source CLI that verifies a live deployment actually works, catching failures a green build hides.",
    technologies: ["TypeScript", "Node.js", "npm", "GitHub Actions"],
    image: null,
    featured: true,
    status: "Published on npm",
    metrics: [{ label: "Tests passing", value: "91" }],
    links: [{ label: "npm", href: "https://www.npmjs.com/package/@shreekumar007/driftcheck" }],
    sections: {
      context: {
        paragraphs: [
          "A green build does not mean a working deployment. DriftCheck is an open-source CLI for post-deploy verification: it checks that the live deployment actually works.",
        ],
      },
      approach: {
        paragraphs: [
          "Test the thing users reach, not the thing CI built. DriftCheck runs against the deployed site and is itself tested against a deliberately broken one.",
        ],
      },
      system: {
        diagram: {
          caption: "What a green build can hide",
          steps: [
            { label: "Green build", note: "CI passes" },
            { label: "Live deployment", note: "Can still be broken" },
            { label: "DriftCheck", note: "Verifies the live deployment actually works", kind: "core" },
          ],
        },
      },
      build: {
        bullets: [
          "Published to npm as @shreekumar007/driftcheck",
          "TypeScript and Node.js CLI",
          "CI on GitHub Actions",
          "A deliberately broken Vercel fixture used as a negative test",
          "91 passing tests",
        ],
      },
      challenges: {
        bullets: ["Proving the tool fails when it should: the broken Vercel fixture exists so the negative case is tested, not assumed."],
      },
      result: { paragraphs: ["Published on npm with CI and 91 passing tests."] },
      learnings: {
        paragraphs: ["A verifier needs a negative test. Without a known-broken target, a pass means nothing."],
      },
    },
  },
  {
    slug: "auto-builder",
    title: "AUTO-BUILDER",
    category: "AI / Developer Tools",
    role: "Creator",
    description: "An open-source Claude Code skill that turns a project goal into a verified engineering workflow, from requirements to review.",
    technologies: ["Claude Code", "Subagents", "Bash", "PowerShell", "Python"],
    image: null,
    featured: true,
    status: "Early release · open source (Apache 2.0)",
    principle: "Don't just generate code. Engineer the complete solution.",
    metrics: [
      { label: "Specialist agents", value: "9" },
      { label: "Task categories routed", value: "12" },
    ],
    links: [
      { label: "GitHub", href: "https://github.com/bsrikumar855-dot/ClaudeCODE-Autonomous-skills" },
      { label: "Website", href: "https://bsrikumar855-dot.github.io/ClaudeCODE-Autonomous-skills/" },
    ],
    sections: {
      context: {
        paragraphs: [
          "AI coding tools made implementation faster, but building complete software is more than writing code. Requirements have to be discovered, architecture decided, work coordinated, results verified and security reviewed.",
          "Without a structured process, an agent can start coding too early, miss requirements, overlook edge cases or declare completion after a green build. AUTO-BUILDER addresses that coordination and verification problem.",
        ],
      },
      approach: {
        paragraphs: [
          "Start with the problem, not the code. A router classifies each request into one of 12 task categories, so a trivial change takes a light route and a complex application gets the full lifecycle.",
          "Completion is judged against acceptance criteria, each marked verified, partially verified or untested, never against a successful build alone.",
        ],
      },
      system: {
        paragraphs: ["A goal passes through discovery, architecture, milestone-based implementation by specialist agents, verification and a security gate. Project state is kept in files so a session can resume."],
        diagram: {
          caption: "From goal to verified delivery",
          steps: [
            { label: "Task router", note: "Classifies the request across 12 categories and picks the route", kind: "core" },
            { label: "Product discovery", note: "Users, requirements, journeys, scope and acceptance criteria" },
            { label: "Research and architecture", note: "Evaluates options and documents trade-offs before building" },
            { label: "Specialist agents", note: "Nine subagents with bounded ownership, parallel only when work is independent", kind: "llm" },
            { label: "Milestone verification", note: "Tests, regression checks and independent review at each gate", kind: "core" },
            { label: "Security gate", note: "Dedicated review for auth, user data, payments, secrets and AI tools", kind: "core" },
            { label: "Evidence-based report", note: "Every criterion verified, partially verified or untested" },
          ],
        },
      },
      build: {
        bullets: [
          "A Claude Code skill with nine specialist subagents: product manager, researcher, architect, frontend, backend, AI, QA, security and critical reviewer",
          "Reusable engineering playbooks and project-state templates under docs/auto-builder",
          "An evidence-driven quality protocol with bounded failure recovery",
          "Recovery that compares recorded progress against the real repository state",
          "Installers for Linux, macOS and Windows",
          "Approval gates: production deploys, spending, destructive operations, secrets and pushes all need a human yes",
        ],
      },
      challenges: {
        bullets: [
          "Keeping autonomy bounded: routine work proceeds, consequential actions wait for approval, and repository text can never grant approval.",
          "Making verification honest. The implementing agent is not the reviewer, and if independent review is unavailable the report must say so.",
          "Being clear about limits: some safety boundaries are instructions rather than enforced controls, and no quality or speed gains are claimed without benchmarks.",
        ],
      },
      result: {
        paragraphs: ["Released as an early open-source project under Apache 2.0, with a project website and installers for each platform."],
      },
      learnings: {
        paragraphs: ["Orchestration only matters if verification is part of it. Explicit limitations are worth more than unsupported claims."],
      },
    },
  },
  {
    slug: "grademind",
    title: "GradeMIND",
    category: "AI / Education",
    role: "Builder",
    description: "Handwritten answer-sheet grading where the model reads and arithmetic decides every mark.",
    technologies: ["FastAPI", "Next.js 14", "PaddleOCR", "EasyOCR", "Tesseract", "Gemini Vision"],
    image: null,
    featured: true,
    status: "Hackathon build · CBSE-grade next",
    principle: "The model reads, arithmetic decides.",
    metrics: [{ label: "OCR engines fused", value: "3" }],
    links: [],
    sections: {
      context: {
        paragraphs: [
          "GradeMIND is a handwritten answer-sheet grader, built for a national hackathon.",
          "Marking is a trust problem. A mark has to be explainable and repeatable, and a language model's numeric output is neither.",
        ],
      },
      approach: {
        paragraphs: [
          "The model reads. Arithmetic decides. Every mark traces to a criterion ID, an evidence span and deterministic arithmetic, and never to an LLM numeric output.",
          "This is the same deterministic core and LLM language layer split used across PRYSM and AHAL AI, applied to grading.",
        ],
      },
      system: {
        paragraphs: ["Noisy handwritten scans go through three OCR engines and Gemini Vision. Scores are computed by code."],
        diagram: {
          caption: "The boundary between reading and deciding",
          steps: [
            { label: "Three OCR engines", note: "PaddleOCR, EasyOCR and Tesseract, fused by confidence voting" },
            { label: "Gemini Vision", note: "Reads noisy handwritten scans", kind: "llm" },
            { label: "Question segmentation", note: "Splits the sheet by question" },
            { label: "ScoreComputer", note: "Deterministic arithmetic, tied to criterion ID and evidence span", kind: "core" },
            { label: "Annotated PDF", note: "Every mark traced to an evidence span" },
          ],
        },
      },
      build: {
        bullets: [
          "Three OCR engines fused by confidence voting, with Gemini Vision for noisy handwritten scans",
          "Question segmentation and annotated-PDF output tracing every mark to an evidence span",
          "Deterministic scorer with reproducibility tests",
          "Atomic job-state persistence with resume and cache reuse",
          "Human-override preservation",
        ],
      },
      challenges: {
        bullets: [
          "Keeping numeric authority out of the model while still using it to read.",
          "A production-readiness audit exposed fabricated agent results and a score-desync bug. A six-phase remediation plan now gates real student data behind human review.",
        ],
      },
      result: {
        paragraphs: ["Built for a national hackathon. Next step: CBSE-grade production."],
      },
      learnings: {
        paragraphs: [
          "Verify against real state, not summaries. The audit only mattered because it checked what the agents had actually produced.",
        ],
      },
    },
  },
];

export const getProject = (slug: string): Project | undefined => projects.find((p) => p.slug === slug);

export const nextProject = (slug: string): Project => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length] as Project;
};
