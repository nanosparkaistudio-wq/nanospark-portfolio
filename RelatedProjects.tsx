"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "../ui/Reveal";
import { LogoBadge } from "../ui/LogoBadge";
import type { Project } from "@/lib/projects";

function RelatedCard({ project, index }: { project: Project; index: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [primed, setPrimed] = useState(false);

  return (
    <Reveal delay={index * 0.08}>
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
        className="group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-card transition-shadow duration-500 hover:shadow-glow"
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
        <div className="absolute left-4 top-4">
          <LogoBadge logo={project.logo} brand={project.brand} size={30} />
        </div>
        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="label text-muted">{project.category}</p>
          <h3 className="mt-1 font-display text-lg font-medium text-ink">
            {project.title}
          </h3>
        </div>
      </Link>
    </Reveal>
  );
}

export function RelatedProjects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;

  return (
    <section className="relative border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <span className="label text-blue">Related work</span>
          <h2 className="mt-4 font-display text-display-md font-semibold">
            Where to look next.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <RelatedCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
