import { GeminiError, streamGemini } from "@/lib/chat/gemini";
import { LIMITS, MESSAGES, clientIp, looksLikeInjection, originAllowed, parseMessages } from "@/lib/chat/guard";
import { CANARY, buildSystemPrompt } from "@/lib/chat/prompt";
import { checkRate } from "@/lib/chat/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const SECURITY_HEADERS = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };

const json = (status: number, error: string, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify({ error }), { status, headers: { "Content-Type": "application/json", ...SECURITY_HEADERS, ...extra } });

const text = (body: string | ReadableStream<Uint8Array>) =>
  new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", ...SECURITY_HEADERS } });

export async function POST(req: Request) {
  // 1. Domain fence: only this site (and its previews and local development) may call the endpoint
  if (!originAllowed(req)) return json(403, "Not allowed.");
  if (!req.headers.get("content-type")?.includes("application/json")) return json(415, "Invalid request.");

  // 2. Rate limits: per visitor, and a global daily cap that protects the free Gemini quota
  const rate = await checkRate(clientIp(req));
  if (!rate.ok) {
    return json(429, rate.scope === "global" ? MESSAGES.busy : MESSAGES.tooMany, { "Retry-After": String(rate.retryAfter) });
  }

  // 3. Size and shape of the request
  const raw = await req.text();
  if (raw.length > LIMITS.maxBodyBytes) return json(413, "Request too large.");
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, "Invalid request.");
  }
  const parsed = parseMessages(body);
  if (!parsed.ok) return json(parsed.status, parsed.error);

  // 4. Obvious prompt-injection attempts never reach the model
  if (parsed.messages.some((m) => m.role === "user" && looksLikeInjection(m.content))) return text(MESSAGES.blocked);

  // 5. The model, fenced by the system prompt; its output is watched for a leaked prompt
  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let tail = "";
      let sent = false;
      try {
        for await (const chunk of streamGemini({ system: buildSystemPrompt(), messages: parsed.messages, signal: req.signal })) {
          tail = (tail + chunk).slice(-(CANARY.length * 2));
          if (tail.toLowerCase().includes(CANARY)) {
            controller.enqueue(encoder.encode(`\n\n${MESSAGES.blocked}`));
            break;
          }
          sent = true;
          controller.enqueue(encoder.encode(chunk));
        }
        if (!sent) controller.enqueue(encoder.encode(MESSAGES.deflect));
      } catch (err) {
        const status = err instanceof GeminiError ? err.status : 500;
        if (!(req.signal.aborted)) {
          controller.enqueue(encoder.encode(sent ? "\n\n(The reply was cut off. Please try again.)" : status === 429 ? MESSAGES.busy : status === 451 ? MESSAGES.deflect : MESSAGES.unavailable));
        }
        console.error("[chat] model error", status); // never log what the visitor asked
      } finally {
        controller.close();
      }
    },
  });
  return text(stream);
}

// Anything else is not allowed
export const GET = () => json(405, "Method not allowed.", { Allow: "POST" });
