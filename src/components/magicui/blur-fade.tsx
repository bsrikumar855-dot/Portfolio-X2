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

const BlurFade = ({ children, className, duration = 0.6, delay = 0, yOffset = 14, inView = true, inViewMargin = "-8% 0px", blur = "5px" }: BlurFadeProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const seen = useInView(ref, { once: true, margin: inViewMargin as never });
  const show = !inView || seen;

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      initial={{ y: yOffset, opacity: 0, filter: `blur(${blur})` }}
      animate={show ? { y: 0, opacity: 1, filter: "blur(0px)" } : undefined}
      transition={{ delay, duration, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default BlurFade;
