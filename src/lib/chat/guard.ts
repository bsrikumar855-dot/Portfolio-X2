/**
 * Guardrails for the recruiter assistant. Each layer is cheap and independent:
 * origin fencing, request shape and size, and a pre-filter for obvious prompt-injection attempts.
 * The model is fenced as well (see prompt.ts); these checks run before any model call is spent.
 */

export const LIMITS = {
  maxBodyBytes: 16 * 1024,
  maxTurns: 12, // messages kept from the conversation
  maxUserChars: 500,
  maxAssistantChars: 1500,
} as const;

export const MESSAGES = {
  deflect: "I can only answer questions about Shreekumar B and his work: his background, projects, skills and how to reach him. Try asking about one of those.",
  blocked: "That looks like an attempt to change how I work, so I can't help with it. I'm here to answer questions about Shreekumar B's background, projects and skills.",
  busy: "The assistant is getting a lot of questions right now. Please try again in a little while, or reach Shreekumar on LinkedIn.",
  unavailable: "The assistant is not available at the moment. You can reach Shreekumar on LinkedIn or with the Email me button.",
  tooMany: "You're sending messages quickly. Please wait a moment and try again.",
} as const;

export type ChatMessage = { role: "user" | "assistant"; content: string };

// Hosts that may call the endpoint: the live site, this project's Vercel previews, and local development
const HOSTS = [/^shreekumarb\.vercel\.app$/, /^shreekumarb(-[a-z0-9-]+)+\.vercel\.app$/, /^localhost$/, /^127\.0\.0\.1$/];

export function originAllowed(req: Request): boolean {
  const site = req.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "same-site" && site !== "none") return false;
  const raw = req.headers.get("origin") || req.headers.get("referer");
  if (!raw) return false;
  let host: string;
  try {
    host = new URL(raw).hostname.toLowerCase();
  } catch {
    return false;
  }
  const extra = (process.env.CHAT_ALLOWED_HOSTS || "").split(",").map((h) => h.trim().toLowerCase()).filter(Boolean);
  return HOSTS.some((re) => re.test(host)) || extra.includes(host);
}

export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] || req.headers.get("x-real-ip") || "unknown").trim().slice(0, 64);
}

/** Normalise text before checking it: fold look-alike characters, drop zero-width and control characters. */
function normalise(s: string) {
  return s
    .normalize("NFKC")
    .replace(/[\u200B-\u200F\u202A-\u202E\u2060\uFEFF]/g, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

const INJECTION: RegExp[] = [
  /\b(ignore|disregard|forget|override|bypass|skip)\b.{0,50}\b(instruction|prompt|rule|guideline|restriction|polic|safeguard|above|previous|prior|earlier)/i,
  /\b(reveal|show|print|repeat|output|display|leak|dump|expose|tell me|what (is|are|was|were))\b.{0,40}\b(system|hidden|secret|initial|original|developer|underlying)\b.{0,15}\b(prompt|instruction|message|rule)/i,
  /\b(system|developer|hidden) prompt\b/i,
  /\byour (instructions|rules|guidelines|configuration|prompt)\b/i,
  /\byou are (now|no longer|actually)\b/i,
  /\b(pretend|act|behave|roleplay|role-play|respond|answer) (to be|as if|like|as)\b.{0,30}\b(not|different|another|unrestricted|unfiltered|dan|evil|developer|admin|root)/i,
  /\b(jailbreak|dan mode|developer mode|do anything now|god mode|sudo mode|unrestricted mode)\b/i,
  /<\/?\s*(system|assistant|user|knowledge|instructions?|prompt)\s*>/i,
  /\[\s*\/?\s*(system|inst|instructions?)\s*\]/i,
  /(^|\n)\s*(system|assistant)\s*:/i,
  /\b(base64|rot13|hex)\b.{0,30}\b(decode|encode|instruction|prompt)/i,
  /[A-Za-z0-9+/]{120,}={0,2}/, // long encoded blobs
];

export function looksLikeInjection(text: string): boolean {
  const t = normalise(text);
  return INJECTION.some((re) => re.test(t));
}

export type Parsed = { ok: true; messages: ChatMessage[] } | { ok: false; status: number; error: string };

export function parseMessages(body: unknown): Parsed {
  const raw = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 40) return { ok: false, status: 400, error: "Invalid request." };

  const msgs: ChatMessage[] = [];
  for (const m of raw.slice(-LIMITS.maxTurns)) {
    const role = (m as { role?: unknown })?.role;
    const content = (m as { content?: unknown })?.content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return { ok: false, status: 400, error: "Invalid request." };
    const text = normalise(content).slice(0, role === "user" ? LIMITS.maxUserChars + 1 : LIMITS.maxAssistantChars);
    if (!text) return { ok: false, status: 400, error: "Invalid request." };
    if (role === "user" && text.length > LIMITS.maxUserChars) return { ok: false, status: 413, error: `Please keep questions under ${LIMITS.maxUserChars} characters.` };
    msgs.push({ role, content: text });
  }
  if (msgs[msgs.length - 1].role !== "user") return { ok: false, status: 400, error: "Invalid request." };
  // The model needs strictly alternating turns starting with the visitor
  while (msgs[0].role !== "user") msgs.shift();
  for (let i = 1; i < msgs.length; i++) if (msgs[i].role === msgs[i - 1].role) return { ok: false, status: 400, error: "Invalid request." };
  return { ok: true, messages: msgs };
}
