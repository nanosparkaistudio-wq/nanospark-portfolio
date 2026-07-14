"use client";

import { LucideIcon } from "lucide-react";

export function IconTile({
  icon: Icon,
  active = false,
  size = 20,
}: {
  icon: LucideIcon;
  active?: boolean;
  size?: number;
}) {
  return (
    <span
      className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-500 ease-premium ${
        active
          ? "border-white/20 bg-gradient-to-b from-white/[0.14] to-white/[0.02] shadow-glow"
          : "border-line bg-gradient-to-b from-white/[0.06] to-white/[0.01]"
      }`}
    >
      {/* top-left light catch, for a subtle 3D bevel */}
      <span className="pointer-events-none absolute inset-0 rounded-xl bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18),transparent_55%)]" />
      <Icon
        size={size}
        strokeWidth={1.5}
        aria-hidden="true"
        className={`relative z-10 transition-colors duration-500 ${
          active ? "text-ink" : "text-muted"
        }`}
      />
    </span>
  );
}
