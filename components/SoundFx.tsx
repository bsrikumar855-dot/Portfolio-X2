"use client";

import { useEffect } from "react";
import { initSound, sfx, unlockSound } from "@/lib/sound";

/** Wires the sound kit to the page (renders nothing): restores the preference, unlocks audio on the first gesture, ticks on clicks and a soft note on hover. */
export function SoundFx() {
  useEffect(() => {
    initSound();
    const unlock = () => unlockSound();
    const opts = { passive: true, capture: true } as const;
    window.addEventListener("pointerdown", unlock, opts);
    window.addEventListener("keydown", unlock, opts);
    window.addEventListener("touchend", unlock, opts);
    const interactive = (e: Event) => (e.target instanceof Element ? e.target.closest("a[href], button, summary") : null);
    const onClick = (e: MouseEvent) => {
      const el = interactive(e);
      if (el && !el.closest("[data-no-sfx]")) sfx.click();
    };
    let last: Element | null = null;
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = interactive(e);
      if (!el) {
        last = null;
        return;
      }
      if (el === last) return;
      last = el;
      sfx.hover();
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("pointerover", onOver, true);
    return () => {
      window.removeEventListener("pointerdown", unlock, opts);
      window.removeEventListener("keydown", unlock, opts);
      window.removeEventListener("touchend", unlock, opts);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("pointerover", onOver, true);
    };
  }, []);
  return null;
}
