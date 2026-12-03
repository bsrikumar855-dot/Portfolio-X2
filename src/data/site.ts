import { Icons } from "@/components/icons";
import { FileText, FolderGit2, HomeIcon, UserRound } from "lucide-react";

// Every fact below comes from the previous site (index.html, projects/*.html) or the résumé PDF.
export const SITE_URL = "https://shreekumarb.vercel.app";
export const OG_IMAGE = `${SITE_URL}/assets/img/og.png`;
export const PROFILE_IMAGE = `${SITE_URL}/assets/img/linkedin-photo.jpg`;
export const RESUME = "/assets/Shreekumar-B-Resume.pdf";

export const SOCIAL = {
  github: "https://github.com/bsrikumar855-dot",
  linkedin: "https://linkedin.com/in/shreekumar-b-103922381",
  npm: "https://www.npmjs.com/package/@shreekumar007/driftcheck",
  email: "mailto:bsrikumar855@gmail.com",
};

export const IDENTITY =
  "Shreekumar B is an AI engineer and full-system builder based in Coimbatore, India, studying B.Tech Artificial Intelligence & Data Science at Sri Shakthi Institute of Engineering and Technology.";

export const DATA = {
  name: "Shreekumar B",
  firstName: "Shreekumar",
  initials: "SB",
  location: "Coimbatore, India",
  roles: ["AI Engineer", "Full-System Builder"],
  description:
    "AI engineer and full-system builder in Coimbatore. I ship the model, the backend and the interface as one system, and keep the LLM out of the decisions that have to be right.",
  about: [
    "I build products where AI meets interface: interview readiness, AI compliance and developer tooling.",
    "What I care about is deterministic trust boundaries: a hard line between decision logic and the LLM language layer, treated as an architecture and safety requirement.",
    "I work spec-driven and test-enforced, and I verify what agents and collaborators report against the real repository state instead of trusting summaries.",
    "Right now: PRYSM as a continuous compliance operating system, and UNBLUFF toward cloud deployment.",
  ],
  avatarUrl: "/assets/img/linkedin-photo.jpg",
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/#projects", icon: FolderGit2, label: "Projects" },
    { href: "/about.html", icon: UserRound, label: "About" },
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
    },
  ],
  // TODO(shreekumar): the résumé lists no employer or internship, so there is no Work Experience section.
  achievements: [
    {
      title: "HackerRank Orchestrate",
      win: "Global rank #51",
      description:
        "Score 70.7/100 with Buy or Wait?, an AI financial-affordability agent built with Claude Code. An earlier round ranked #209.",
      href: "/projects/buy-or-wait.html",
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
  skills: {
    row1: [
      "Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Python", "FastAPI",
      "Node.js", "Fastify", "Express", "PostgreSQL", "Supabase", "MongoDB", "SQLite",
    ],
    row2: [
      "LLMs", "RAG", "OCR", "YOLO", "Agentic systems", "Gemini API", "Claude Code",
      "ChromaDB", "Firestore", "Git", "GitHub Actions", "npm", "Figma", "Cloud Run",
    ],
  },
} as const;

export const FAQ = [
  {
    q: "Who is Shreekumar B?",
    a: "Shreekumar B is an AI engineer and full-system builder based in Coimbatore, India. He ships the model, the backend and the interface as one system, and keeps the LLM out of the decisions that have to be right.",
  },
  {
    q: "Where is Shreekumar B based?",
    a: "Shreekumar B is based in Coimbatore, India. He is studying B.Tech in Artificial Intelligence & Data Science (expected 2029) at Sri Shakthi Institute of Engineering and Technology.",
  },
  {
    q: "What has Shreekumar B built?",
    a: "Shreekumar B has built 16 projects across AI compliance, developer tooling and interview readiness. Examples are UNBLUFF, a mock placement interviewer, PRYSM, a continuous AI compliance operating system, and DriftCheck, a CLI published on npm.",
  },
  {
    q: "What is DriftCheck?",
    a: "DriftCheck is an open-source CLI, published on npm as @shreekumar007/driftcheck, that verifies a live deployment actually works. It catches failures that a green build hides, and ships with CI on GitHub Actions and 91 passing tests.",
  },
  {
    q: "What is PRYSM?",
    a: "PRYSM is a continuous AI compliance operating system: an LLM gateway with a tamper-evident evidence trail. It turns AI regulations into versioned controls and enforces them inline, and an LLM finding never closes a control without human confirmation.",
  },
  {
    q: "What has Shreekumar B won?",
    a: "Shreekumar B holds global rank #51 in HackerRank Orchestrate (score 70.7/100) and won the Crowdera UI/UX Hackathon with Vidiyal. He was also a finalist at HackXelerate 26', a national-level hackathon, as Team Lead for Minchal.",
  },
];
