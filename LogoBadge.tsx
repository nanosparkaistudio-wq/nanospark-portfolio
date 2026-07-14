"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Shows a brand's real logo if one is set and loads successfully; falls
 * back to a monogram badge (first letters of the brand name) otherwise.
 * This means every project card works immediately with zero setup, and
 * upgrades automatically the moment you add a real logo file — see
 * CONTENT_GUIDE.md.
 */
export function LogoBadge({
  logo,
  brand,
  size = 36,
}: {
  logo?: string;
  brand: string;
  size?: number;
}) {
  const [failed, setFailed] = useState(false);
  const showLogo = Boolean(logo) && !failed;

  const initials = brand
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div
      className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-white/5 backdrop-blur-sm"
      style={{ height: size, width: size }}
    >
      {showLogo ? (
        <Image
          src={logo as string}
          alt={`${brand} logo`}
          fill
          sizes={`${size}px`}
          className="object-contain p-1.5"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="font-mono text-[11px] text-ink" aria-hidden="true">
          {initials}
        </span>
      )}
    </div>
  );
}
