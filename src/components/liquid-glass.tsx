"use client";

import { useEffect, useId, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A displacement map for a pill: neutral (128, 128) in the middle, and along the rim each pixel
 * carries the direction towards the pill's inside, strongest at the very edge. Applied to the
 * backdrop, it bends what is behind the glass the way the curved rim of a glass lens does.
 */
function pillDisplacementMap(w = 480, h = 64, bezel = 11) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(w, h);
  const r = h / 2;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5;
      const py = y + 0.5;
      // nearest point on the pill's centre line
      const nx = Math.min(Math.max(px, r), w - r);
      const dx = nx - px;
      const dy = r - py;
      const dist = Math.hypot(dx, dy);
      const depth = r - dist; // 0 at the rim, growing inwards
      let vx = 0;
      let vy = 0;
      if (depth >= 0 && depth < bezel && dist > 0.001) {
        const t = 1 - depth / bezel;
        const m = t * t; // strongest at the rim, easing to nothing
        vx = (dx / dist) * m; // direction towards the inside
        vy = (dy / dist) * m;
      }
      const i = (y * w + x) * 4;
      img.data[i] = Math.round(128 + 127 * vx);
      img.data[i + 1] = Math.round(128 + 127 * vy);
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL("image/png");
}

const isChromium = () => /Chrome\//.test(navigator.userAgent) && !/CriOS|FxiOS|EdgiOS/.test(navigator.userAgent);

/**
 * Liquid glass for a pill-shaped surface: frosted, bright-rimmed, and in Chromium it genuinely
 * refracts what is behind it (SVG displacement on the backdrop). Elsewhere it is frosted glass with
 * the same rim and sheen. Place it as the first child of a `relative` rounded-full container.
 */
export function LiquidGlass({ className }: { className?: string }) {
  const id = "lg" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const ref = useRef<HTMLDivElement>(null);
  const filterRef = useRef<SVGFilterElement>(null);
  const imageRef = useRef<SVGFEImageElement>(null);

  useEffect(() => {
    const el = ref.current;
    const filter = filterRef.current;
    const image = imageRef.current;
    if (!el) return;

    let ro: ResizeObserver | undefined;
    // Backdrop blur and refraction are the costly part of the first paint, so they start once the page is idle
    const start = () => {
      el.dataset.ready = "";
      if (!filter || !image || !isChromium()) return;
      image.setAttribute("href", pillDisplacementMap());
      // The filter region and the map follow the glass as it resizes (the dock grows as icons magnify)
      const fit = () => {
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        if (!w || !h) return;
        for (const [k, v] of [["x", 0], ["y", 0], ["width", w], ["height", h]] as const) {
          filter.setAttribute(k, String(v));
          image.setAttribute(k, String(v));
        }
      };
      fit();
      ro = new ResizeObserver(fit);
      ro.observe(el);
      el.dataset.refract = "";
    };

    const idle = "requestIdleCallback" in window ? window.requestIdleCallback(start, { timeout: 1200 }) : globalThis.setTimeout(start, 600);
    return () => {
      if ("requestIdleCallback" in window) window.cancelIdleCallback(idle as number);
      else globalThis.clearTimeout(idle as ReturnType<typeof setTimeout>);
      ro?.disconnect();
      delete el.dataset.ready;
      delete el.dataset.refract;
    };
  }, []);

  return (
    <>
      <svg aria-hidden width="0" height="0" className="pointer-events-none absolute size-0">
        <defs>
          <filter ref={filterRef} id={id} filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" colorInterpolationFilters="sRGB" x="0" y="0" width="1" height="1">
            <feImage ref={imageRef} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="map" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale="28" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <div aria-hidden className="lg-shadow" />
      <div ref={ref} aria-hidden className={cn("lg-glass", className)} style={{ "--lg-filter": `url(#${id})` } as React.CSSProperties} />
    </>
  );
}
