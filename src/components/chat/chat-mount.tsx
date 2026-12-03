"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// The chat code is only downloaded the first time someone opens it
const ChatPanel = dynamic(() => import("@/components/chat/chat-panel").then((m) => m.ChatPanel), { ssr: false });

export function ChatMount() {
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const toggle = () => {
      setLoaded(true);
      setOpen((o) => !o);
    };
    window.addEventListener("toggle-chat", toggle);
    return () => window.removeEventListener("toggle-chat", toggle);
  }, []);

  return loaded ? <ChatPanel open={open} onClose={() => setOpen(false)} /> : null;
}
