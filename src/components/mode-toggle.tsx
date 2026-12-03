"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export function ModeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      aria-label="Toggle light and dark theme"
      data-theme-toggle=""
      className={cn("flex items-center justify-center", className)}
      // Once the droplet effect has loaded it handles the click itself; this is the plain fallback
      onClick={(e) => {
        if (e.currentTarget.dataset.fx !== "ready") setTheme(resolvedTheme === "dark" ? "light" : "dark");
      }}
    >
      <Sun className="hidden size-full dark:block" aria-hidden />
      <Moon className="size-full dark:hidden" aria-hidden />
    </button>
  );
}
