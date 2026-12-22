"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Cycles through `words`; each new word eases in with a CSS animation (`.word-in`). The full list stays readable for assistive tech. */
export function WordRotate({ words, duration = 2600, className }: { words: readonly string[]; duration?: number; className?: string }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), duration);
    return () => clearInterval(id);
  }, [words.length, duration]);

  return (
    <span className={cn("relative inline-flex overflow-hidden align-bottom", className)}>
      <span className="sr-only">{words.join(", ")}</span>
      <span key={words[index]} aria-hidden className="word-in inline-block">
        {words[index]}
      </span>
    </span>
  );
}
