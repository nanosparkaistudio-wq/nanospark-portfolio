"use client";

// The scroll-reveal wrapper used by nearly every section on the site.
// Wrap any block in <Reveal> to fade + slide it in once it scrolls into
// view. `once: true` means it only plays the first time — it won't
// re-trigger on scroll-up, which would feel gimmicky on a premium site.
import { motion } from "framer-motion";
import { ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
