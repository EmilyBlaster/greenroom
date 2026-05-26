"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Slides + fades into view from a chosen side, once, as it scrolls in. */
export function RevealFrom({
  children,
  direction = "left",
  distance = 32,
  delay = 0,
  className,
}: {
  children: ReactNode;
  direction?: "left" | "right";
  distance?: number;
  delay?: number;
  className?: string;
}) {
  const x = direction === "left" ? -distance : distance;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
