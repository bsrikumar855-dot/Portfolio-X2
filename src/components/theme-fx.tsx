"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";
import { flushSync } from "react-dom";
import "@/components/pinui/theme-switch.css";

type Engine = { busy: () => boolean; destroy: () => void };

const COVER = { light: "#fafafa", dark: "#000000" } as const;

/**
 * Pin UI's droplet effect, run full-screen from the dock's theme button: a drop falls onto the
 * button, splashes, and the new theme is revealed live through a circle growing from it (a view
 * transition). Browsers without view transitions get a flat flood instead. Without the effect
 * (still loading, reduced motion) it just switches.
 */
export function ThemeFx() {
  const { resolvedTheme, setTheme } = useTheme();
  const wrapRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const fxRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Engine | null>(null);
  const themeRef = useRef(resolvedTheme);
  const setThemeRef = useRef(setTheme);

  useEffect(() => {
    themeRef.current = resolvedTheme;
    setThemeRef.current = setTheme;
    // keep the scene's idea of the current theme in step with the page (the engine reads it)
    const root = rootRef.current;
    if (root && resolvedTheme && !engineRef.current?.busy()) root.dataset.theme = resolvedTheme === "light" ? "light" : "dark";
  }, [resolvedTheme, setTheme]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const root = rootRef.current;
    const fx = fxRef.current;
    const button = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
    if (!wrap || !root || !fx || !button) return;
    let cancelled = false;

    // Live reveal: the page switches theme and the new theme is shown through the growing circle
    // (View Transitions API). Returns undefined where unsupported, and the engine floods instead.
    let usedLive = false;
    const live = (next: "light" | "dark", x: number, y: number, ms: number, easing: string) => {
      const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> } };
      if (!doc.startViewTransition) return undefined;
      usedLive = true;
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 2;
      const vt = doc.startViewTransition(() => {
        const el = document.documentElement;
        el.classList.remove("light", "dark");
        el.classList.add(next);
        el.style.colorScheme = next;
        flushSync(() => setThemeRef.current(next));
      });
      return vt.ready
        .then(() =>
          document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: ms, easing, pseudoElement: "::view-transition-new(root)" },
          ).finished,
        )
        .then(() => vt.finished)
        .then(
          () => undefined,
          () => undefined,
        );
    };

    // The overlay costs nothing while idle: it is display:none until a switch starts, and hidden again after.
    // It is shown in the capture phase, so it is in place before the engine's own click handler measures it.
    const show = () => {
      wrap.classList.remove("hidden");
      wrap.dataset.active = "";
    };
    const hide = () => {
      wrap.classList.add("hidden");
      delete wrap.dataset.active;
    };

    // Fallback reveal: once the flood has covered the screen and the page has switched, fade the cover out
    const reveal = (next: "light" | "dark") => {
      const cover = document.createElement("div");
      cover.style.cssText = `position:absolute;inset:0;background:${COVER[next]}`;
      wrap.appendChild(cover);
      const done = () => {
        cover.remove();
        hide();
      };
      cover.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: "ease-out", fill: "forwards" }).finished.then(done, done);
    };

    const load = () =>
      import("@/components/pinui/theme-switch-engine").then(({ createThemeSwitch }) => {
        if (cancelled) return;
        root.dataset.theme = themeRef.current === "light" ? "light" : "dark";
        engineRef.current = createThemeSwitch({
          root,
          button,
          fx,
          effect: () => "droplet",
          sound: () => false,
          reveal: live,
          onCommit: (next) => {
            if (usedLive) window.setTimeout(hide, 80);
            else if (root.querySelector(".pts__flood")) reveal(next);
            else window.setTimeout(hide, 0); // instant switch (reduced motion): nothing to cover
            usedLive = false;
            setThemeRef.current(next);
          },
        });
        button.addEventListener("click", show, { capture: true });
        button.dataset.fx = "ready";
      });

    // Load the effect shortly after the page settles (until then the button just switches)
    const timer = window.setTimeout(load, 600);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      engineRef.current?.destroy();
      engineRef.current = null;
      button.removeEventListener("click", show, { capture: true });
      delete button.dataset.fx;
    };
  }, []);

  return (
    <div ref={wrapRef} aria-hidden className="theme-fx pointer-events-none fixed inset-0 z-[70] hidden">
      <div ref={rootRef} className="pts" data-fill data-theme="dark">
        <div ref={fxRef} className="pts__fx" />
      </div>
    </div>
  );
}
