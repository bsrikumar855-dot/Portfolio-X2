"use client";

import { MessageCircle } from "lucide-react";

/** The dock's "ask" button: opens (or closes) the recruiter assistant. */
export function ChatButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      data-chat-open=""
      aria-label="Chat with Shreekumar"
      aria-haspopup="dialog"
      className={className}
      onClick={() => window.dispatchEvent(new Event("toggle-chat"))}
    >
      <MessageCircle className="size-full" aria-hidden />
    </button>
  );
}
