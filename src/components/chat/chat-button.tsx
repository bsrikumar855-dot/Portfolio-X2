"use client";

import { MessageCircle } from "lucide-react";
import { DockTip } from "@/components/dock-tip";

/**
 * The dock's "ask" button. The icon scales with the dock's magnification, and the real button is laid over the
 * whole circle (absolute inset-0 on the dock icon), so a click anywhere on the circle counts, not just on the glyph.
 */
export function ChatButton() {
  return (
    <>
      <MessageCircle className="size-full" aria-hidden />
      <DockTip label="Ask about me">
        <button
          type="button"
          data-chat-open=""
          aria-label="Chat with Shreekumar"
          aria-haspopup="dialog"
          className="absolute inset-0 cursor-pointer rounded-full"
          // Pass the moment of the click itself, so a busy page cannot make two quick clicks look far apart
          onClick={(e) => window.dispatchEvent(new CustomEvent("toggle-chat", { detail: { t: e.timeStamp } }))}
        />
      </DockTip>
    </>
  );
}
