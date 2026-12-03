"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  yOffset?: number;
  /** Wait until the element scrolls into view (default). Set false to play on load. */
  inView?: boolean;
  inViewMargin?: string;
  blur?: string;
}

/** Plays on load with a CSS animation, so the content is on screen at first paint and never waits for JavaScript. */
function OnLoad({ children, className, delay = 0, duration = 0.6, yOffset = 14 }: BlurFadeProps) {
  return (
    <div className={cn("rise", className)} style={{ "--d": `${delay}s`, "--t": `${duration}s`, "--y": `${yOffset}px` } as React.CSSProperties}>
      {children}
    </div>
  );
}

/** Reveals when scrolled into view. */
function OnScroll({ children, className, duration = 0.6, delay = 0, yOffset = 14, inViewMargin = "-8% 0px" }: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const seen = useInView(ref, { once: true, margin: inViewMargin as never });
  // Same markup on the server and the client (so hydration always matches); reduced motion just skips the animation
  const show = seen || !!reduce;

  return (
    <motion.div
      ref={ref}
      initial={{ y: yOffset, opacity: 0 }}
      animate={show ? { y: 0, opacity: 1 } : undefined}
      transition={reduce ? { duration: 0 } : { delay, duration, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const BlurFade = (props: BlurFadeProps) => (props.inView === false ? <OnLoad {...props} /> : <OnScroll {...props} />);

export default BlurFade;
