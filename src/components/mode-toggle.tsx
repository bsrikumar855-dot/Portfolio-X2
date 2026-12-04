"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { flushSync } from "react-dom";
import { DockTip } from "@/components/dock-tip";

type WithTransitions = Document & { startViewTransition?: (update: () => void) => unknown };

/** The dock's theme button: icons scale with the dock, and the real button covers the whole circle. */
export function ModeToggle() {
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
    <>
      <Sun className="hidden size-full dark:block" aria-hidden />
      <Moon className="size-full dark:hidden" aria-hidden />
      <DockTip label="Theme">
        <button type="button" aria-label="Toggle light and dark theme" className="absolute inset-0 cursor-pointer rounded-full" onClick={toggle} />
      </DockTip>
    </>
  );
}
