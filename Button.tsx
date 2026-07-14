"use client";

// Shared button primitive used across every CTA on the site. Both variants
// share a "magnetic" hover effect (pulls a few px toward the cursor) —
// see useMagnetic() below. Change `strength` there to dial the effect
// up or down.
import { ReactNode, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

function useMagnetic(strength = 0.25) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 16, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 200, damping: 16, mass: 0.3 });

  const onMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * strength);
    y.set((e.clientY - rect.top - rect.height / 2) * strength);
  };

  const onMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { ref, style: { x: sx, y: sy }, onMouseMove, onMouseLeave };
}

export function Button({
  children,
  href,
  variant = "primary",
  icon = true,
}: {
  children: ReactNode;
  href: string;
  variant?: "primary" | "ghost";
  icon?: boolean;
}) {
  const magnetic = useMagnetic(variant === "primary" ? 0.22 : 0.16);

  if (variant === "primary") {
    return (
      <motion.a
        ref={magnetic.ref}
        href={href}
        style={magnetic.style}
        onMouseMove={magnetic.onMouseMove}
        onMouseLeave={magnetic.onMouseLeave}
        data-cursor-hover
        className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-canvas transition-[transform,box-shadow] duration-500 ease-premium hover:shadow-glow active:scale-[0.97]"
      >
        <span className="absolute inset-0 -z-10 translate-y-full bg-spark-gradient transition-transform duration-500 ease-premium group-hover:translate-y-0" />
        <span className="relative z-10 transition-colors duration-500 group-hover:text-ink">
          {children}
        </span>
        {icon && (
          <ArrowUpRight
            size={16}
            aria-hidden="true"
            className="relative z-10 transition-all duration-500 group-hover:rotate-45 group-hover:text-ink"
          />
        )}
      </motion.a>
    );
  }

  return (
    <motion.a
      ref={magnetic.ref}
      href={href}
      style={magnetic.style}
      onMouseMove={magnetic.onMouseMove}
      onMouseLeave={magnetic.onMouseLeave}
      data-cursor-hover
      className="group inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 text-sm font-medium text-ink transition-colors duration-500 ease-premium hover:border-blue/50 hover:bg-white/[0.03]"
    >
      {children}
      {icon && (
        <ArrowUpRight
          size={16}
          aria-hidden="true"
          className="transition-transform duration-500 group-hover:rotate-45 group-hover:text-blue"
        />
      )}
    </motion.a>
  );
}
