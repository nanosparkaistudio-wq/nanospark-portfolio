"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import { LogoBadge } from "../ui/LogoBadge";
import { getFeaturedProjects, type Project } from "@/lib/projects";

// Pulls straight from lib/projects.ts (any project with `featured: true`) —
// there's no separate dataset to keep in sync here. To change what shows
// in this strip, toggle `featured` on the relevant project instead.
const FEATURED = getFeaturedProjects();

function WorkCard({ project, index }: { project: Project; index: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  // Video `src` is only attached once the card is actually hovered, so the
  // browser never downloads six preview clips just because they're on
  // screen — this is the single biggest performance win on this page.
  const [primed, setPrimed] = useState(false);

  return (
    <Reveal delay={index * 0.07}>
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="group relative"
      >
        <Link
          href={`/work/${project.slug}`}
          data-cursor-hover
          onMouseEnter={() => {
            setPrimed(true);
            videoRef.current?.play();
          }}
          onMouseLeave={() => {
            videoRef.current?.pause();
            if (videoRef.current) videoRef.current.currentTime = 0;
          }}
          className="relative block aspect-[4/5] cursor-pointer overflow-hidden rounded-3xl border border-line bg-card shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] transition-shadow duration-500 hover:shadow-glow"
        >
          <Image
            src={project.poster}
            alt={`${project.title} — ${project.category} commercial still`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover opacity-90 transition-opacity duration-500 group-hover:opacity-0"
          />

          {primed && (
            <video
              ref={videoRef}
              src={project.video}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/10 to-transparent" />

          <div className="absolute inset-0 flex flex-col justify-between p-6">
            <div className="flex items-start justify-between">
              <span className="font-mono text-xs text-faint">
                {String(index + 1).padStart(2, "0")} / {String(FEATURED.length).padStart(2, "0")}
              </span>
              <LogoBadge logo={project.logo} brand={project.brand} size={32} />
            </div>

            <div className="flex items-end justify-between">
              <div>
                <p className="label text-muted">{project.category}</p>
                <h3 className="mt-1 font-display text-2xl font-medium text-ink">
                  {project.title}
                </h3>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:border-white/30">
                <Play size={14} className="ml-0.5 fill-ink text-ink" aria-hidden="true" />
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    </Reveal>
  );
}

export function FeaturedWork() {
  return (
    <section id="work" className="relative border-t border-line py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <span className="label text-violet">Featured work</span>
            <h2 className="mt-4 max-w-xl font-display text-display-md font-semibold">
              Our six strongest spots.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="#contact" variant="ghost">
              Start a Project
            </Button>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((project, i) => (
            <WorkCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
