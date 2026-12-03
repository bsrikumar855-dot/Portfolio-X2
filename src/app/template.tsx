"use client";

import { motion, useReducedMotion } from "motion/react";

/** Re-mounts on every navigation, so each page eases in instead of snapping. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  // Same markup on the server and the client, so hydration always matches; reduced motion only skips the animation
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={reduce ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
