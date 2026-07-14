"use client";

// Was a "Testimonials" section with fake placeholder quotes ("Client
// Name" / "Role, Company") — shipping obviously-fake testimonials reads
// worse to visitors than having no social proof at all, so this section
// makes an honest case instead. Swap it back for WhyAiFirst once you've
// collected 2-3 real client quotes — same card layout, just real content:
// { quote, name, role } objects mapped into <blockquote> cards.
import { Zap, Eye, Repeat } from "lucide-react";
import { Reveal } from "../ui/Reveal";

const REASONS = [
  {
    icon: Zap,
    title: "Days, not weeks",
    body: "No shoot to schedule, no crew to coordinate. A finished commercial in 3 days instead of 3 weeks.",
  },
  {
    icon: Eye,
    title: "See it before you commit",
    body: "Your first commercial is produced free. You see the actual quality before spending anything.",
  },
  {
    icon: Repeat,
    title: "Iterate like software",
    body: "Don't like a scene? Regenerate it. Traditional reshoots cost thousands — this doesn't.",
  },
];

export function WhyAiFirst() {
  return (
    <section id="why" className="relative border-t border-line py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <span className="label text-blue">Why AI-first</span>
          <h2 className="mt-4 max-w-xl font-display text-display-md font-semibold">
            The case for producing this way.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3">
          {REASONS.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.08} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-line bg-card p-7">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5">
                  <r.icon size={16} className="text-ink" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-display text-lg font-medium text-ink">
                  {r.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {r.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
