"use client";

import { Reveal } from "../ui/Reveal";

export function About() {
  return (
    <section id="about" className="relative border-t border-line py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <Reveal>
            <span className="label text-blue">About NanoSpark</span>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-display text-display-md font-medium leading-[1.15] text-ink">
              NanoSpark is a one-studio production house. No cameras,
              no crews, no waiting weeks for a cut —{" "}
              <span className="text-muted">
                just cinematic commercials, built entirely with AI and
                directed with the same discipline as a film set.
              </span>
            </h2>

            <div className="mt-12 grid grid-cols-2 gap-8 border-t border-line pt-8 sm:grid-cols-4">
              {[
                { value: "28+", label: "Commercials shipped" },
                { value: "7", label: "Industries served" },
                { value: "3 days", label: "Avg. turnaround" },
                { value: "0", label: "Cameras used" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
