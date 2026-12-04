"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { flushSync } from "react-dom";
import { cn } from "@/lib/utils";

type WithTransitions = Document & { startViewTransition?: (update: () => void) => unknown };

export function ModeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  function toggle() {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    const doc = document as WithTransitions;
    // A short, soft crossfade between the two themes (View Transitions). Where that is not available, or with
    // reduced motion, the theme simply switches.
    if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTheme(next);
      return;
    }
    doc.startViewTransition(() => {
      const el = document.documentElement;
      el.classList.remove("light", "dark");
      el.classList.add(next);
      el.style.colorScheme = next;
      flushSync(() => setTheme(next));
    });
  }

  return (
    <button type="button" aria-label="Toggle light and dark theme" className={cn("flex items-center justify-center", className)} onClick={toggle}>
      <Sun className="hidden size-full dark:block" aria-hidden />
      <Moon className="size-full dark:hidden" aria-hidden />
    </button>
  );
}
