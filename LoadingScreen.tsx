"use client";

import { useLayoutEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * First-visit loading screen. Shows once per browser session (tracked via
 * sessionStorage), not on every route change — app/template.tsx already
 * handles the lighter per-page transition, this is reserved for the very
 * first paint only.
 */
export function LoadingScreen() {
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);

  // A single useLayoutEffect (not useEffect) handles both the session
  // check and the progress animation. useLayoutEffect resolves before the
  // browser paints, so on a repeat visit within the same session the
  // overlay never gets a chance to flash on screen. Initial state stays
  // `true` on both server and first client render — required to avoid a
  // hydration mismatch — this hook is what skips it, pre-paint, when
  // appropriate.
  useLayoutEffect(() => {
    if (sessionStorage.getItem("ns-loaded")) {
      setShow(false);
      return;
    }

    const start = Date.now();
    const duration = 1400;
    let raf: number;

    const tick = () => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem("ns-loaded", "1");
        setTimeout(() => setShow(false), 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-canvas"
          role="status"
          aria-label="Loading NanoSpark AI Studio"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2.5"
          >
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 2.4, ease: "linear", repeat: Infinity }}
              className="h-2.5 w-2.5 rounded-full bg-spark-gradient"
              aria-hidden="true"
            />
            <span className="font-display text-lg font-semibold tracking-tight text-ink">
              NanoSpark
            </span>
          </motion.div>

          <div className="mt-8 h-[2px] w-40 overflow-hidden rounded-full bg-line">
            <motion.div
              className="h-full bg-spark-gradient"
              style={{ width: `${progress}%` }}
              transition={{ ease: "linear" }}
            />
          </div>

          <span className="mt-4 font-mono text-[11px] text-faint" aria-hidden="true">
            {String(progress).padStart(3, "0")}%
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
