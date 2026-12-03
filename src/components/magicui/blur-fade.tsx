"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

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

const BlurFade = ({ children, className, duration = 0.6, delay = 0, yOffset = 14, inView = true, inViewMargin = "-8% 0px", blur: _blur = "5px" }: BlurFadeProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const seen = useInView(ref, { once: true, margin: inViewMargin as never });
  // Same markup on the server and the client (so hydration always matches); reduced motion just skips the animation
  const show = !inView || seen || !!reduce;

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
};

export default BlurFade;
