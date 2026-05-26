"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.04 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

/**
 * Reveals its children in sequence. Defaults to firing on mount (so an answer
 * reads as assembling); pass `inView` to cascade the children as the grid
 * scrolls into view instead, which suits below-the-fold card grids.
 */
export function Stagger({
  children,
  className,
  inView = false,
}: {
  children: ReactNode;
  className?: string;
  inView?: boolean;
}) {
  const trigger = inView
    ? ({ whileInView: "show", viewport: { once: true, margin: "-80px" } } as const)
    : ({ animate: "show" } as const);
  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      {...trigger}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={item}>
      {children}
    </motion.div>
  );
}
