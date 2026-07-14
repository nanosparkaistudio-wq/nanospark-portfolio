"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { AmbientLights } from "../ui/AmbientLights";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Autoplaying background video can be genuinely uncomfortable for
  // vestibular-disorder / motion-sensitive users — honor the OS-level
  // "reduce motion" setting by freezing on the poster frame instead.
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) videoRef.current?.pause();
  }, []);

  return (
    <section id="top" className="relative flex h-[100svh] min-h-[640px] w-full items-end overflow-hidden">
      {/* Cinematic showreel background — decorative, so it's hidden from
         screen readers; the headline below carries the actual message. */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        poster="/showreel-poster.jpg"
      >
        {/* Replace with your real showreel export — see CONTENT_GUIDE.md */}
        <source src="/showreel.mp4" type="video/mp4" />
      </video>

      {/* Cinematic grade: darken + gradient for legibility */}
      <div className="absolute inset-0 bg-canvas/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/30 to-canvas/70" />
      <div className="pointer-events-none absolute inset-0 bg-spark-radial opacity-70" />
      <AmbientLights />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-40">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-7 flex items-center gap-3"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full animated-gradient" />
          </span>
          <span className="label text-muted">Now booking Q3 commercial slots</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl font-display text-display-xl font-semibold text-ink"
        >
          AI Commercials
          <br />
          <span className="text-gradient">That Feel Real.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 max-w-lg text-lg leading-relaxed text-muted"
        >
          NanoSpark creates cinematic AI commercials that help brands
          stand out.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Button href="#work">View Work</Button>
          <Button href="#contact" variant="ghost">
            Start a Project
          </Button>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <span className="h-9 w-[1px] animate-pulse bg-gradient-to-b from-transparent via-muted to-transparent" />
      </motion.div>
    </section>
  );
}
