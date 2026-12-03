"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";
import { safeStorage } from "@/lib/safe-storage";

// Click sound: "mx-master-3" from the MIT-licensed `button-sounds` package by Josh W. Comeau.
// The one MP3 is self-hosted in public/sounds/btn so no third-party CDN is needed.
const SOUND = "mx-master-3";
const STORAGE_KEY = "sound";
const INTERACTIVE = 'button, a[href], [role="button"], summary, input[type="button"], input[type="submit"]';

const isOff = () => document.documentElement.dataset.sound === "off";

/** Plays a press sound on pointer-down and a release sound on pointer-up for every button and link. */
export function ButtonSounds() {
  useEffect(() => {
    document.documentElement.dataset.sound = safeStorage.get(STORAGE_KEY) === "off" ? "off" : "on";

    let api: typeof import("button-sounds") | null = null;
    // Wait until the page has finished opening (and the browser is idle) before fetching the sound
    const start = () =>
      import("button-sounds").then((m) => {
        m.setPath("/sounds/btn");
        m.load(SOUND);
        api = m;
      });
    const after = () => window.setTimeout(() => ("requestIdleCallback" in window ? window.requestIdleCallback(start, { timeout: 4000 }) : start()), 2500);
    const timer = document.readyState === "complete" ? after() : (window.addEventListener("load", after, { once: true }), 0);

    const onDown = (e: PointerEvent) => {
      if (!api || isOff() || (e.pointerType === "mouse" && e.button !== 0)) return;
      const el = (e.target as Element | null)?.closest?.(INTERACTIVE);
      if (!el || el.matches(":disabled, [aria-disabled='true']")) return;
      const playbackRate = 1 + (Math.random() - 0.5) * 0.1; // a touch of pitch variation
      api.press(SOUND, { volume: 0.4, playbackRate });
      // Nested one-shot listener, so every press is always followed by its release sound.
      window.addEventListener("pointerup", () => api?.release(SOUND, { volume: 0.4, playbackRate }), { once: true });
    };

    document.addEventListener("pointerdown", onDown, { capture: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", after);
      document.removeEventListener("pointerdown", onDown, { capture: true });
    };
  }, []);

  return null;
}

const EVENT = "sound-change";
const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
};
const getSnapshot = () => safeStorage.get(STORAGE_KEY) !== "off";

/** Whether the visitor has click sounds on. Other sound effects follow the same switch. */
export const useSoundEnabled = () => useSyncExternalStore(subscribe, getSnapshot, () => true);

/** Small footer switch so visitors can turn the click sounds off. Remembered between visits. */
export function SoundToggle() {
  const on = useSoundEnabled();

  function toggle() {
    const next = !on;
    safeStorage.set(STORAGE_KEY, next ? "on" : "off");
    document.documentElement.dataset.sound = next ? "on" : "off";
    window.dispatchEvent(new Event(EVENT));
  }

  return (
    <button type="button" onClick={toggle} aria-pressed={on} className="inline-flex items-center gap-1.5 hover:text-brand">
      {on ? <Volume2 className="size-4" aria-hidden /> : <VolumeX className="size-4" aria-hidden />}
      Click sounds: {on ? "on" : "off"}
    </button>
  );
}
