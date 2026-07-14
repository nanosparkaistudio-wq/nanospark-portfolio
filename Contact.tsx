"use client";

import { Reveal } from "../ui/Reveal";
import { AmbientLights } from "../ui/AmbientLights";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-line py-20 sm:py-28 lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-spark-radial opacity-60" />
      <AmbientLights />
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <span className="label text-violet">Start a project</span>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-display-lg font-semibold">
            Your first commercial, on us.
          </h2>
          <p className="mx-auto mt-6 max-w-md text-muted">
            Tell us about your product and we'll produce your first spot
            free — see the quality before you spend a taka.
          </p>
        </Reveal>

        <ContactForm />
      </div>
    </section>
  );
}
