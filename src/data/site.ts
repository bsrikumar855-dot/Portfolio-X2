import { Icons } from "@/components/icons";
import { FileText, FolderGit2, HomeIcon, PenLine, UserRound } from "lucide-react";
import { PROJECTS } from "@/data/projects";

// Every fact below comes from the previous site (index.html, projects/*.html) or the résumé PDF.
export const SITE_URL = "https://shreekumarb.vercel.app";
export const OG_IMAGE = `${SITE_URL}/assets/img/og.png`;
export const PROFILE_IMAGE = `${SITE_URL}/assets/img/profile.png`;
export const RESUME = "/assets/Shreekumar-B-Resume.pdf";

export const GITHUB_USER = "bsrikumar855-dot";

/** The accepted paper (résumé, Dec 2026 version). The PDF is the one linked from the PRYSM project page. */
export const PAPER = {
  title: "PRYSM: A Continuous AI Governance Operating System",
  url: "https://ijrpr.com/uploads/V7ISSUE11/IJRPR73138.pdf",
  venue: "International Journal of Research Publication and Reviews (IJRPR)",
  published: "2026-11",
};

export const SOCIAL = {
  github: "https://github.com/bsrikumar855-dot",
  linkedin: "https://linkedin.com/in/shreekumar-b-103922381",
  npm: "https://www.npmjs.com/package/@shreekumar007/driftcheck",
  email: "mailto:bsrikumar855@gmail.com",
};

export const IDENTITY =
  "Shreekumar B is an AI engineer and full-system builder based in Coimbatore, India. He designs, builds and ships AI agents and products end to end: spec-driven, with deterministic trust boundaries and test-enforced quality.";

export const DATA = {
  name: "Shreekumar B",
  firstName: "Shreekumar",
  initials: "SB",
  location: "Coimbatore, India",
  roles: ["AI Engineer", "Full-System Builder"],
  description:
    "AI engineer and full-system builder. I ship the model, the backend and the interface as one system, and keep the LLM out of the decisions that have to be right.",
  about: [
    "I build products where AI meets interface: interview readiness, AI compliance and developer tooling.",
    "What I care about is deterministic trust boundaries: a hard line between decision logic and the LLM language layer, treated as an architecture and safety requirement.",
    "I work spec-driven and test-enforced, and I verify what agents and collaborators report against the real repository state instead of trusting summaries.",
    "Right now: PRYSM as a continuous compliance operating system, UNBLUFF toward cloud deployment, and AI orchestration with Claude and Codex, plus loop and graph engineering.",
  ],
  avatarUrl: "/assets/img/profile.png",
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/projects", icon: FolderGit2, label: "Projects" },
    { href: "/about.html", icon: UserRound, label: "About" },
    { href: "/blog", icon: PenLine, label: "Blog" },
    { href: RESUME, icon: FileText, label: "Résumé" },
  ],
  social: {
    GitHub: { url: SOCIAL.github, icon: Icons.github },
    LinkedIn: { url: SOCIAL.linkedin, icon: Icons.linkedin },
    Email: { url: SOCIAL.email, icon: Icons.email },
  },
  education: [
    {
      school: "Sri Shakthi Institute of Engineering and Technology",
      degree: "B.Tech in Artificial Intelligence & Data Science",
      place: "Coimbatore, India",
      start: "",
      end: "Expected 2029",
      cgpa: "8.8/10",
    },
  ],
  achievements: [
    {
      title: "HackerRank Orchestrate",
      win: "Global rank #50",
      description:
        "Ranked #50 globally in October 2026 and #51 in September 2026 (70.7/100 with Buy or Wait?, an AI financial-affordability agent built with Claude Code), then #118 of 4,448 in December 2026, the top 2.7%.",
      href: "/projects/buy-or-wait.html",
    },
    {
      title: "Paper accepted at IJRPR",
      win: "Published",
      description:
        "PRYSM: A Continuous AI Governance Operating System, the architecture paper behind the PRYSM project (IJRPR, November 2026).",
      href: "/projects/prysm.html",
    },
    {
      title: "Crowdera UI/UX Hackathon",
      win: "Winner",
      description: "For Vidiyal, a donation and crisis-response platform.",
      href: "/projects/vidiyal.html",
    },
    {
      title: "HackXelerate 26'",
      win: "National finalist",
      description:
        "National-level hackathon. Team Lead for Minchal, a photo-first electricity bill attribution tool.",
      // TODO(shreekumar): Minchal has no project page; add one before linking it.
    },
    {
      title: "ISRO Bharat Antariksh Hackathon 2026",
      win: "Submission",
      description:
        "PS-3, surface AQI and HCHO hotspot identification, as Team Ragnarok. A submission, not a win.",
      href: "/projects/vayu.html",
    },
  ],
} as const;

/** Projects shown on the home page, in this order. Every project keeps its own page and sitemap entry. */
export const FEATURED = ["prysm-engine", "unbluff", "grademind", "bhoomi"] as const;

export type Skillset = {
  slug: string;
  name: string;
  tagline: string;
  /** One or two sentences: what it is and the problem it solves. */
  what: string;
  stepsTitle: string;
  steps: { name: string; note: string }[];
  proof: { value: string; label: string }[];
  limit: string;
  tags: string[];
  links: { label: string; href: string }[];
};

// Facts below come from each skill's own README (AUTO-BUILDER and NO-SHORTCUTS repositories).
export const SKILLSETS: Skillset[] = [
  {
    slug: "auto-builder",
    name: "AUTO-BUILDER",
    tagline: "From idea to verified software.",
    what: "An open-source Claude Code skill with nine specialist subagents. Agents often code too early and call it done once the build passes; this gives them an engineering process with verification at every milestone.",
    stepsTitle: "How it works",
    steps: [
      { name: "Route", note: "12 task types; small changes take a light path" },
      { name: "Discover", note: "users, scope, acceptance criteria, risks" },
      { name: "Design", note: "research options, document the architecture" },
      { name: "Plan", note: "milestones with owners and verification commands" },
      { name: "Delegate", note: "only the specialists needed, in parallel when independent" },
      { name: "Verify", note: "tests, independent review, security gate" },
      { name: "Deliver", note: "evidence report; state saved so work can resume" },
    ],
    proof: [
      { value: "9", label: "specialist agents" },
      { value: "12", label: "task types" },
      { value: "Apache-2.0", label: "early release" },
    ],
    limit: "No claim of a specific quality or speed gain; that needs benchmarks. You approve consequential decisions.",
    tags: ["Claude Code", "Subagents", "Milestones"],
    links: [
      { label: "Website", href: "https://bsrikumar855-dot.github.io/ClaudeCODE-Autonomous-skills/" },
      { label: "GitHub", href: "https://github.com/bsrikumar855-dot/ClaudeCODE-Autonomous-skills" },
    ],
  },
  {
    slug: "no-shortcuts",
    name: "no-shortcuts",
    tagline: "Stop AI coding agents from taking the easy way out.",
    what: "A Claude Code plugin that blocks the cheapest route to green: editing the failing test, mocking the thing under test, hardcoding the expected value, or inventing fallback data. Instructions alone can be ignored, so it enforces them in four layers.",
    stepsTitle: "Four layers",
    steps: [
      { name: "Skill", note: "writes down the easy vs production approach; evidence before \"done\"" },
      { name: "Guard hook", note: "asks before test or CI edits; blocks --no-verify" },
      { name: "Stop hook", note: "audits every change before the agent can finish" },
      { name: "CI gate", note: "same audit on every pull request, out of the agent's reach" },
    ],
    proof: [
      { value: "4/8 → 0/8", label: "unapproved test edits, without vs with (16-session pilot)" },
      { value: "4 of 4", label: "reference cheats caught" },
      { value: "77", label: "tests" },
    ],
    limit: "A pattern-based gate, not a proof. The benchmark is a small sample on one model, so read it as directional.",
    tags: ["Claude Code", "Hooks", "GitHub Action"],
    links: [
      { label: "GitHub", href: "https://github.com/bsrikumar855-dot/NO-SHORTCUTS" },
      { label: "v1.5.1 benchmark", href: "https://github.com/bsrikumar855-dot/NO-SHORTCUTS/releases/tag/v1.5.1" },
    ],
  },
];

export type Experience = {
  company: string;
  role: string;
  kind?: "Internship";
  /** Start month, YYYY-MM. Left out when it is not known. */
  start?: string;
  current?: boolean;
  mode?: "Remote";
  tags?: string[];
  /** What was done, one line each. */
  points?: string[];
  /** A page that proves it (for example the merged pull request). */
  href?: string;
};

// Roles from LinkedIn (Whimsi, InAmigos) and from Shreekumar (Internshala, Quantumard), newest first.
// TODO(shreekumar): Internshala and Quantumard are both "Dec - present": the year is assumed to be 2026. Neither has a
// location yet, so none is shown; add `mode` when you have it.
export const EXPERIENCE: Experience[] = [
  { company: "Internshala", role: "Student Program Ambassador", start: "2026-12", current: true },
  { company: "Quantumard", role: "Ambassador", start: "2026-12", current: true },
  { company: "Whimsi", role: "Campus Ambassador", kind: "Internship", start: "2026-11", current: true, mode: "Remote" },
  { company: "InAmigos Foundation (IAF)", role: "Artificial Intelligence Intern", kind: "Internship", start: "2026-11", current: true, mode: "Remote", tags: ["Artificial Intelligence"] },
  // From the résumé (Dec 2026 version). Both are single-month entries there, so neither is marked current.
  {
    company: "ilastik",
    role: "Open-Source Contributor",
    start: "2026-11",
    tags: ["Merged PR #3267"],
    href: "https://github.com/ilastik/ilastik/pull/3267",
    points: ["Fixed a NumPy 2 bug in image export, verified with output hashes; reviewed and merged by the project."],
  },
  {
    company: "SIET HUB",
    role: "Full-Stack Contributor",
    start: "2026-07",
    points: [
      "Engineered job matching for a portal with 600+ active users, used daily by 3rd- and 4th-year students.",
      "Implemented embedding-based matching with cosine similarity, BullMQ workers and Socket.io alerts.",
    ],
  },
];

// The stack as listed on the portfolio. The chat repeats it to recruiters, so keep only what is really used.
export const STACK: { name: string; items: string[] }[] = [
  { name: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL"] },
  {
    name: "AI & ML",
    items: ["MCP", "LLM agents", "Agentic systems", "Multi-agent systems", "LLMs", "RAG", "Embeddings", "Evaluation sets", "Claude API", "Claude Code", "Codex", "Gemini API", "ChromaDB", "OCR", "YOLO", "PyTorch", "TensorFlow", "pandas", "matplotlib"],
  },
  { name: "Frontend", items: ["Next.js", "React", "Tailwind CSS", "shadcn/ui", "Android", "Flutter", "Figma"] },
  { name: "Backend & Data", items: ["Node.js", "FastAPI", "Flask", "Django", "Fastify", "Express", "REST APIs", "PostgreSQL", "Supabase", "MongoDB", "SQLite", "Firestore", "Redis", "BullMQ", "Socket.io"] },
  { name: "Infrastructure", items: ["Git", "Linux", "GitHub Actions", "npm", "Docker Compose", "Cloud Run", "Playwright", "pytest", "Vitest"] },
];

// The strongest certificates from LinkedIn, DeepLearning.AI first. Titles, issuers and dates are as shown there.
// Others (hackathon participation, HackerRank Orchestrate ranks, ISRO BAH) already appear under the wins.
// TODO(shreekumar): add each "Show credential" URL as `href` to link the certificate itself.
export const CERTIFICATIONS: { title: string; issuer: string; issued: string; href?: string }[] = [
  { title: "Spec-Driven Development with Coding Agents", issuer: "DeepLearning.AI", issued: "Oct 2026" },
  { title: "Building Adaptive AI Agents", issuer: "DeepLearning.AI", issued: "Sep 2026" },
  { title: "AI Prompting for Everyone", issuer: "DeepLearning.AI", issued: "Sep 2026" },
  { title: "AI Fluency: Framework & Foundations", issuer: "Anthropic", issued: "Jul 2026" },
  { title: "Risk Job Simulation", issuer: "Goldman Sachs", issued: "Nov 2026" },
  { title: "Hacktoberfest Organizer", issuer: "Major League Hacking", issued: "Oct 2026" },
];
export const CERTIFICATIONS_URL = `${SOCIAL.linkedin}/details/certifications/`;

export type FocusArea = {
  slug: string;
  title: string;
  status: string;
  what: string;
  how: string[];
  /** Where this already shows up in the skills above. */
  seenIn: string;
};

// TODO(shreekumar): the three areas and the "Claude with Codex" detail come from you; the "how" lines describe
// the practice in general, and "seenIn" lines come from the AUTO-BUILDER and NO-SHORTCUTS READMEs. Adjust anything
// that does not match how you actually work.
export const FOCUS: FocusArea[] = [
  {
    slug: "orchestration",
    title: "AI orchestration",
    status: "Using daily: Claude with Codex",
    what: "Running more than one coding agent on one project, with a lead session that owns the plan, the integration and the final call.",
    how: [
      "Split the work into bounded tasks, each with an owner and acceptance criteria",
      "Hand each task to the agent that suits it; run independent work in parallel",
      "Have one agent review another, and check reports against the real repository, not the summary",
    ],
    seenIn: "AUTO-BUILDER: nine specialist subagents, with the lead session owning integration",
  },
  {
    slug: "loops",
    title: "Loop engineering",
    status: "Working on",
    what: "Designing the loop an agent runs in, not only its prompt: act, check, correct, and know when to stop.",
    how: [
      "End every pass with a check that can fail: tests, a build, an audit",
      "Send failures back as concrete findings to fix, with a retry limit so a loop cannot spin",
      "Keep a human on anything consequential",
    ],
    seenIn: "no-shortcuts: the Stop hook audits the work and sends findings back, at most twice",
  },
  {
    slug: "graphs",
    title: "Graph engineering",
    status: "Working on",
    what: "Modelling an agent workflow as a graph: steps are nodes, dependencies and decisions are edges, and state flows between them.",
    how: [
      "Give every node explicit inputs and outputs, and an acceptance check",
      "Let edges carry dependencies, branches and retry paths; run independent branches in parallel",
      "Persist state at each node, so a run can resume where it stopped",
    ],
    seenIn: "AUTO-BUILDER: milestone plans built around dependencies, with saved project state for recovery",
  },
];

export const FAQ = [
  {
    q: "Who is Shreekumar B?",
    a: "Shreekumar B is an AI engineer and full-system builder based in Coimbatore, India. He ships the model, the backend and the interface as one system, and keeps the LLM out of the decisions that have to be right.",
  },
  {
    q: "Where is Shreekumar B based?",
    a: "Shreekumar B is based in Coimbatore, India, where he designs and ships AI agents and products. He is also completing a B.Tech in Artificial Intelligence & Data Science at Sri Shakthi Institute of Engineering and Technology.",
  },
  {
    q: "What has Shreekumar B built?",
    a: `Shreekumar B has built ${PROJECTS.length} projects across AI compliance, developer tooling, interview readiness and agriculture. Featured are PRYSM Engine, a runtime policy gate for AI agent tool calls, UNBLUFF, a mock placement interviewer, GradeMIND, examiner-assisted grading, and Bhoomi, a voice-first Marathi crop-health AI for paddy farmers. He also published DriftCheck, a CLI on npm.`,
  },
  {
    q: "What is DriftCheck?",
    a: "DriftCheck is an open-source CLI, published on npm as @shreekumar007/driftcheck, that verifies a live deployment actually works. It catches failures that a green build hides, and ships with CI on GitHub Actions and 125 automated tests.",
  },
  {
    q: "What is PRYSM Engine?",
    a: "PRYSM Engine is an MCP security proxy that enforces a versioned policy on every AI agent tool call, so an agent tricked by malicious instructions is stopped before it does something unsafe, such as leaking private files. It has 600+ automated tests and records each decision in a hash-chained audit trail. It adds 2.5 ms median and 11.3 ms p99 latency, and on 306 legitimate tool calls it measured a 5.2% false-positive rate, with the test cases published.",
  },
  {
    q: "What is UNBLUFF?",
    a: "UNBLUFF prepares students for placements by testing whether they can defend each claim on their resume. It uses deterministic scoring with evidence checks and a resume heatmap, an AI mentor with persistent memory, and learning modules for 27 DSA patterns and 12 DBMS topics. It has 1,700+ automated tests.",
  },
  {
    q: "What is PRYSM?",
    a: "PRYSM is a continuous AI compliance operating system: an LLM gateway with a tamper-evident evidence trail. It turns AI regulations into versioned controls and enforces them inline, and an LLM finding never closes a control without human confirmation.",
  },
  {
    q: "What has Shreekumar B won?",
    a: "Shreekumar B ranked #50 globally in HackerRank Orchestrate in October 2026 and #51 in September 2026, then #118 of 4,448 in December 2026 (top 2.7%). He won the Crowdera UI/UX Hackathon with Vidiyal, was a national finalist at HackXelerate 26' as Team Lead for Minchal, and has a paper accepted at IJRPR: PRYSM: A Continuous AI Governance Operating System. He also has a merged open-source pull request in ilastik.",
  },
];
