"use client";

import { X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";

type PanelProps = { open: boolean; onClose: () => void };

// The chat code is a separate chunk. It is fetched once, in the background after the page has opened (or as
// soon as someone reaches for the button), and a failed download can be retried.
let loading: Promise<ComponentType<PanelProps>> | null = null;
const loadPanel = () =>
  (loading ??= import("@/components/chat/chat-panel")
    .then((m) => m.ChatPanel)
    .catch((err) => {
      loading = null;
      throw err;
    }));

/** Shown the instant the button is pressed, until the real panel is ready (or if it cannot be loaded). */
function Shell({ failed, onClose, onRetry }: { failed: boolean; onClose: () => void; onRetry: () => void }) {
  return (
    <div
      role="dialog"
      aria-label="Chat with Shreekumar"
      className="fixed bottom-24 right-3 z-50 flex h-[min(72vh,560px)] w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] sm:right-6 sm:w-[400px]"
    >
      <header className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <h2 className="text-sm font-semibold">Shreekumar B</h2>
        <button type="button" onClick={onClose} aria-label="Close chat" className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
          <X className="size-4" aria-hidden />
        </button>
      </header>
      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center text-sm text-muted-foreground">
        {failed ? (
          <>
            <p>I couldn&apos;t load the chat. Check your connection and try again.</p>
            <button type="button" onClick={onRetry} className="rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background">
              Try again
            </button>
          </>
        ) : (
          <span className="inline-flex gap-1.5" aria-label="Loading">
            <i className="size-2 animate-pulse rounded-full bg-muted-foreground" />
            <i className="size-2 animate-pulse rounded-full bg-muted-foreground [animation-delay:150ms]" />
            <i className="size-2 animate-pulse rounded-full bg-muted-foreground [animation-delay:300ms]" />
          </span>
        )}
      </div>
    </div>
  );
}

export function ChatMount() {
  const [Panel, setPanel] = useState<ComponentType<PanelProps> | null>(null);
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const lastToggle = useRef(0);

  const fetchPanel = useCallback(() => {
    setFailed(false);
    loadPanel().then((P) => setPanel(() => P), () => setFailed(true));
  }, []);

  useEffect(() => {
    const toggle = (e: Event) => {
      // A second press right after the first (a double click, or an impatient one) must not undo it. The time is
      // taken from the click itself, not from when this handler happens to run on a busy page.
      const t = (e as CustomEvent<{ t?: number }>).detail?.t ?? performance.now();
      if (t - lastToggle.current < 500) return;
      lastToggle.current = t;
      setOpen((o) => !o);
      fetchPanel();
    };
    window.addEventListener("toggle-chat", toggle);

    // Get ready before it is needed: when the pointer or keyboard reaches the button, and once the page is idle
    const warm = () => loadPanel().then((P) => setPanel(() => P), () => {});
    const btn = document.querySelector("[data-chat-open]");
    btn?.addEventListener("pointerenter", warm, { once: true });
    btn?.addEventListener("focus", warm, { once: true });
    const idle = window.setTimeout(() => ("requestIdleCallback" in window ? window.requestIdleCallback(warm, { timeout: 6000 }) : warm()), 4000);

    return () => {
      window.removeEventListener("toggle-chat", toggle);
      btn?.removeEventListener("pointerenter", warm);
      btn?.removeEventListener("focus", warm);
      window.clearTimeout(idle);
    };
  }, [fetchPanel]);

  const close = useCallback(() => setOpen(false), []);

  if (Panel) return <Panel open={open} onClose={close} />;
  return open ? <Shell failed={failed} onClose={close} onRetry={fetchPanel} /> : null;
}
