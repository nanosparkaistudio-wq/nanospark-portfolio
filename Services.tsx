"use client";

import { Reveal } from "../ui/Reveal";

const SERVICES = [
  {
    title: "AI Commercial Production",
    desc: "Full-spec brand commercials scripted, generated, and edited end to end — from concept to a delivered cut.",
  },
  {
    title: "Product Ads",
    desc: "Short-form product spotlights built for feed and story placements, tuned for the first three seconds.",
  },
  {
    title: "Brand Films",
    desc: "Longer-form brand storytelling that builds identity, not just a single sale.",
  },
  {
    title: "Creative Direction",
    desc: "Script, shot list, and pacing decisions made before a single frame is generated.",
  },
];

export function Services() {
  return (
    <section id="services" className="relative border-t border-line py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <span className="label text-blue">What we make</span>
          <h2 className="mt-4 max-w-2xl font-display text-display-md font-semibold">
            One studio. Every asset your launch needs.
          </h2>
        </Reveal>

        <div className="mt-16 divide-y divide-line border-t border-line">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <div className="group grid grid-cols-1 gap-4 py-8 md:grid-cols-[80px_1fr_1fr] md:items-center">
                <span className="font-mono text-sm text-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-2xl font-medium text-ink transition-colors duration-300 md:group-hover:text-gradient md:text-3xl">
                  {s.title}
                </h3>
                {/*
                  Full opacity by default (touch devices can't hover, so
                  copy must be readable without any interaction). Only
                  screens with real hover support (md and up, `md:` +
                  pointer-fine handled globally) get the dim → reveal
                  treatment as a subtle attention cue.
                */}
                <p className="max-w-md text-sm leading-relaxed text-muted opacity-100 transition-opacity duration-300 md:opacity-60 md:group-hover:opacity-100">
                  {s.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
