"use client";

import { SendHorizontal, Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { MarkdownLite } from "@/components/chat/markdown-lite";
import { cn } from "@/lib/utils";

type Msg = { id: number; role: "user" | "assistant"; text: string; /** left out of the history sent to the model */ skip?: boolean; error?: boolean };

const MAX_CHARS = 500;
const SUGGESTIONS = [
  "Give me a quick summary of his background",
  "What has he built?",
  "What is PRYSM Engine?",
  "What is he working on now?",
  "How can I contact him?",
];

/** Recruiter assistant: answers only about Shreekumar, from this site's own content. */
export function ChatPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const nextId = useRef(1);
  const abortRef = useRef<AbortController | null>(null);
  const lastSend = useRef(0);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Focus the box when opened, and give focus back to the dock button when closed
  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(t);
    }
    document.querySelector<HTMLElement>("[data-chat-open]")?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => () => abortRef.current?.abort(), []);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open]);

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim().slice(0, MAX_CHARS);
      const now = Date.now();
      if (!text || busy || now - lastSend.current < 1200) return;
      lastSend.current = now;

      const userMsg: Msg = { id: nextId.current++, role: "user", text };
      const replyId = nextId.current++;
      const history = [...messages.filter((m) => !m.skip), userMsg].slice(-10).map((m) => ({ role: m.role, content: m.text }));
      setMessages((m) => [...m, userMsg, { id: replyId, role: "assistant", text: "" }]);
      setInput("");
      setBusy(true);

      const ctrl = new AbortController();
      abortRef.current = ctrl;
      const patch = (fn: (m: Msg) => Msg) => setMessages((all) => all.map((m) => (m.id === replyId ? fn(m) : m)));
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history }),
          signal: ctrl.signal,
        });
        if (!res.ok || !res.body) {
          let msg = "Something went wrong. Please try again.";
          try {
            msg = ((await res.json()) as { error?: string }).error || msg;
          } catch {}
          patch((m) => ({ ...m, text: msg, error: true, skip: true }));
          setMessages((all) => all.map((m) => (m.id === userMsg.id ? { ...m, skip: true } : m)));
          return;
        }
        const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
        let acc = "";
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          acc += value;
          patch((m) => ({ ...m, text: acc }));
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          patch((m) => ({ ...m, text: "I couldn't reach the assistant. Check your connection and try again.", error: true, skip: true }));
          setMessages((all) => all.map((m) => (m.id === userMsg.id ? { ...m, skip: true } : m)));
        }
      } finally {
        setBusy(false);
        abortRef.current = null;
      }
    },
    [busy, messages],
  );

  return (
    <div
      role="dialog"
      aria-label="Ask about Shreekumar"
      aria-hidden={!open}
      className={cn(
        "fixed bottom-24 right-3 z-50 flex h-[min(72vh,560px)] w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] transition-[opacity,transform] duration-200 ease-out sm:right-6 sm:w-[400px]",
        open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      )}
      {...(!open ? { inert: true } : {})}
    >
      <header className="flex items-start justify-between gap-3 border-b border-border px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-full bg-foreground text-background">
            <Sparkles className="size-4" aria-hidden />
          </span>
          <div className="leading-tight">
            <h2 className="text-sm font-semibold">Ask about Shreekumar</h2>
            <p className="text-xs text-muted-foreground">AI assistant · answers only from this site</p>
          </div>
        </div>
        <button type="button" onClick={onClose} aria-label="Close chat" className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
          <X className="size-4" aria-hidden />
        </button>
      </header>

      <div ref={listRef} data-lenis-prevent className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4 text-sm leading-relaxed" aria-live="polite">
        {messages.length === 0 ? (
          <div className="space-y-3">
            <p className="text-muted-foreground">Hi! I can answer questions about Shreekumar&apos;s background, projects, skills and wins. Try one of these:</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-border bg-background px-3 py-1.5 text-left text-xs font-medium transition-colors hover:border-brand/60 hover:bg-muted">
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((m) => (
            <div key={m.id} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[88%] rounded-2xl px-3.5 py-2",
                  m.role === "user" ? "rounded-br-md bg-foreground text-background" : "rounded-bl-md border border-border bg-background",
                  m.error && "border-destructive/50 text-destructive",
                )}
              >
                {m.role === "assistant" ? (
                  m.text ? (
                    <MarkdownLite text={m.text} />
                  ) : (
                    <span className="inline-flex gap-1 py-1" aria-label="Thinking">
                      <i className="size-1.5 animate-pulse rounded-full bg-muted-foreground" />
                      <i className="size-1.5 animate-pulse rounded-full bg-muted-foreground [animation-delay:150ms]" />
                      <i className="size-1.5 animate-pulse rounded-full bg-muted-foreground [animation-delay:300ms]" />
                    </span>
                  )
                ) : (
                  <span className="whitespace-pre-wrap break-words">{m.text}</span>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <form
        className="border-t border-border p-3"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <div className="flex items-end gap-2 rounded-xl border border-border bg-background px-3 py-2 focus-within:border-brand/60">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value.slice(0, MAX_CHARS))}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(input);
              }
            }}
            rows={1}
            maxLength={MAX_CHARS}
            placeholder="Ask about his work…"
            aria-label="Your question"
            className="max-h-24 min-h-6 flex-1 resize-none bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label="Send"
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-opacity disabled:opacity-30"
          >
            <SendHorizontal className="size-4" aria-hidden />
          </button>
        </div>
        <p className="mt-2 text-[11px] leading-snug text-muted-foreground">
          AI-generated from this site&apos;s content, so it can be wrong. Messages are processed by Google&apos;s Gemini API: please don&apos;t share anything sensitive.
          {input.length > 400 && <span className="ml-1 font-medium text-foreground">{MAX_CHARS - input.length} left</span>}
        </p>
      </form>
    </div>
  );
}
