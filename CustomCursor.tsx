"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [usingKeyboard, setUsingKeyboard] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const ringX = useSpring(x, { stiffness: 300, damping: 30, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 300, damping: 30, mass: 0.4 });

  useEffect(() => {
    // Only show on devices with a real pointer (skip touch)
    const fine = window.matchMedia("(pointer: fine)").matches;
    setEnabled(fine);
    if (!fine) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
      // Unconditional (not gated on reading `usingKeyboard`, which would
      // be a stale value from this effect's mount-time closure) — React
      // bails out of a re-render if the value hasn't actually changed.
      setUsingKeyboard(false);
    };

    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setHovering(!!target.closest("a, button, [data-cursor-hover]"));
    };

    // If the person switches to keyboard navigation (Tab), the real
    // cursor doesn't move — without this, the custom cursor would sit
    // frozen wherever the mouse last was, disconnected from the visible
    // focus outline, which reads as a bug rather than a feature.
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab") setUsingKeyboard(true);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[100]"
      aria-hidden
      style={{ opacity: visible && !usingKeyboard ? 1 : 0 }}
    >
      {/* core dot — snaps instantly */}
      <motion.div
        style={{ x, y }}
        className="absolute left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink"
      />
      {/* trailing ring — lags slightly, expands on hover */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: hovering ? 2.2 : 1,
          opacity: hovering ? 0.5 : 0.35,
        }}
        transition={{ scale: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
        className="absolute left-0 top-0 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink"
      />
    </div>
  );
}
