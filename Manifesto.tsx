"use client";

// A deliberate rhythm-break. Every other section on this page follows
// the same shape: eyebrow label → h2 → card grid. Repeated eight times
// in a row, that reads as a template, not a considered piece of design.
// This section has no label, no cards, no grid — just one oversized
// statement, center-aligned, to give the page a breath before Services.
import { motion } from "framer-motion";

export function Manifesto() {
  return (
    <section className="relative border-t border-line py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-3xl font-medium leading-[1.15] text-ink sm:text-4xl lg:text-5xl"
        >
          Every commercial here was written,{" "}
          <span className="text-gradient">shot, and cut</span> without a
          single camera on set — directed with the same discipline
          either way.
        </motion.p>
      </div>
    </section>
  );
}
