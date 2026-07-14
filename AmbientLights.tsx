"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function AmbientLights({ variant = "default" }: { variant?: "default" | "violet-lead" }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["6%", "-10%"]);

  const first = variant === "violet-lead" ? "bg-violet" : "bg-blue";
  const second = variant === "violet-lead" ? "bg-blue" : "bg-violet";

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <motion.div
        style={{ y: y1 }}
        className={`absolute -left-24 top-0 h-[26rem] w-[26rem] rounded-full ${first} opacity-[0.07] blur-[110px]`}
      />
      <motion.div
        style={{ y: y2 }}
        className={`absolute -right-24 bottom-0 h-[22rem] w-[22rem] rounded-full ${second} opacity-[0.06] blur-[110px]`}
      />
    </div>
  );
}
