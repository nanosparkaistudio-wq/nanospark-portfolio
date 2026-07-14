"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/**
 * A real form instead of bare mailto buttons — collects the info you
 * actually need (name, email, what they want made) with inline
 * validation, then hands it off as a pre-filled email.
 *
 * This is a deliberate static-site tradeoff: there's no backend, so
 * "submit" opens the person's email client with everything pre-filled
 * rather than posting to a server. If you later want true in-page
 * submission (no email client required), swap the `onSubmit` body for
 * a fetch() to a form endpoint service — Web3Forms and Formspree both
 * have free tiers that work without any backend of your own.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [touched, setTouched] = useState(false);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isValid = name.trim().length > 0 && emailValid && details.trim().length > 0;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!isValid) return;

    const subject = encodeURIComponent(`Project inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${details}`
    );
    window.location.href = `mailto:hello@nanospark.studio?subject=${subject}&body=${body}`;
  }

  const inputClasses =
    "w-full rounded-xl border border-line bg-card px-4 py-3.5 text-sm text-ink placeholder:text-faint transition-colors duration-300 focus:border-blue/50 focus:outline-none";

  return (
    <motion.form
      onSubmit={handleSubmit}
      noValidate
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto mt-10 max-w-md text-left"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs text-faint">
            Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClasses}
            placeholder="Your name"
            autoComplete="name"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs text-faint">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClasses}
            placeholder="you@brand.com"
            autoComplete="email"
            aria-invalid={touched && !emailValid}
          />
          {touched && email.length > 0 && !emailValid && (
            <p className="mt-1.5 text-xs text-blue">Enter a valid email address.</p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="details" className="mb-1.5 block text-xs text-faint">
          What do you need made?
        </label>
        <textarea
          id="details"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          rows={4}
          className={`${inputClasses} resize-none`}
          placeholder="Tell us about your product and the kind of commercial you're picturing."
        />
      </div>

      <button
        type="submit"
        data-cursor-hover
        className="group relative mt-6 flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-canvas transition-transform duration-500 ease-premium hover:scale-[1.01] active:scale-[0.98] disabled:opacity-60"
      >
        <span className="absolute inset-0 -z-10 translate-y-full bg-spark-gradient transition-transform duration-500 ease-premium group-hover:translate-y-0" />
        <span className="relative z-10 transition-colors duration-500 group-hover:text-ink">
          Send project details
        </span>
        <ArrowUpRight
          size={16}
          aria-hidden="true"
          className="relative z-10 transition-all duration-500 group-hover:rotate-45 group-hover:text-ink"
        />
      </button>

      <p className="mt-3 text-center text-xs text-faint">
        Opens your email app with everything filled in — or write directly to{" "}
        <a href="mailto:hello@nanospark.studio" className="text-muted underline underline-offset-2 hover:text-ink">
          hello@nanospark.studio
        </a>
      </p>
    </motion.form>
  );
}
