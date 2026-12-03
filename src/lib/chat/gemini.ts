import type { ChatMessage } from "@/lib/chat/guard";

const API = "https://generativelanguage.googleapis.com/v1beta/models";

export class GeminiError extends Error {
  constructor(public status: number) {
    super(`gemini ${status}`);
  }
}

const SAFETY = ["HARM_CATEGORY_HARASSMENT", "HARM_CATEGORY_HATE_SPEECH", "HARM_CATEGORY_SEXUALLY_EXPLICIT", "HARM_CATEGORY_DANGEROUS_CONTENT"].map((category) => ({
  category,
  threshold: "BLOCK_MEDIUM_AND_ABOVE",
}));

/** Streams the model's text, chunk by chunk. Throws GeminiError on an HTTP failure before any text. */
export async function* streamGemini(opts: { system: string; messages: ChatMessage[]; signal: AbortSignal }): AsyncGenerator<string> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new GeminiError(503);
  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

  const request = () =>
    fetch(`${API}/${encodeURIComponent(model)}:streamGenerateContent?alt=sse`, {
      method: "POST",
      headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
      signal: opts.signal,
      cache: "no-store",
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: opts.system }] },
        contents: opts.messages.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
        generationConfig: { maxOutputTokens: 1024 },
        safetySettings: SAFETY,
      }),
    });
  let res = await request();
  // The model is occasionally overloaded for a moment: one quick retry, before anything has been sent
  if ([500, 502, 503, 504].includes(res.status)) {
    await new Promise((r) => setTimeout(r, 700));
    res = await request();
  }
  if (!res.ok || !res.body) throw new GeminiError(res.status);

  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buf = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += value;
    let nl: number;
    while ((nl = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, nl).trim();
      buf = buf.slice(nl + 1);
      if (!line.startsWith("data:")) continue;
      let chunk: { candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[]; promptFeedback?: { blockReason?: string } };
      try {
        chunk = JSON.parse(line.slice(5));
      } catch {
        continue;
      }
      if (chunk.promptFeedback?.blockReason) throw new GeminiError(451);
      for (const part of chunk.candidates?.[0]?.content?.parts ?? []) if (part.text && !part.thought) yield part.text;
    }
  }
}
