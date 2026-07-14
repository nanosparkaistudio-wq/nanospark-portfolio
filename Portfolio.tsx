"use client";

// Full portfolio browser — category pills filter a stagger-animated grid.
// All project data (including which categories exist) is sourced from
// lib/projects.ts, so adding a project there is the only step needed for
// it to show up here automatically.
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Car,
  Cpu,
  UtensilsCrossed,
  Refrigerator,
  Sparkles,
  Landmark,
  SprayCan,
} from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { AmbientLights } from "../ui/AmbientLights";
import { IconTile } from "../ui/IconTile";
import { LogoBadge } from "../ui/LogoBadge";
import { CATEGORIES, getProjectsByCategory, type Category, type Project } from "@/lib/projects";

// Each category maps to one monochrome Lucide icon, rendered inside the
// beveled IconTile for a soft 3D look. Swap any icon here to restyle a
// category without touching layout code.
const CATEGORY_ICONS: Record<Category, typeof Car> = {
  Automotive: Car,
  Electronics: Cpu,
  "Food & Beverage": UtensilsCrossed,
  "Home Appliances": Refrigerator,
  Cosmetics: Sparkles,
  "Banking & Fintech": Landmark,
  "Household Products": SprayCan,
};

const gridVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, x: -36, y: 24 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

function ProjectCard({ project }: { project: Project }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  // The video element (and its network request) is only mounted after the
  // first hover — with up to 7 categories × several projects each, eagerly
  // loading every preview clip would be a real performance problem.
  const [primed, setPrimed] = useState(false);

  return (
    <motion.div variants={cardVariants}>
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
        className="group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-card shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] transition-shadow duration-500 hover:shadow-glow"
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

        <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/15 to-transparent" />

        {/* Brand mark — real logo if set on the project, monogram otherwise */}
        <div className="absolute left-5 top-5">
          <LogoBadge logo={project.logo} brand={project.brand} size={36} />
        </div>

        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="label text-muted">{project.category}</p>
          <h3 className="mt-1 font-display text-xl font-medium text-ink">
            {project.title}
          </h3>
          <p className="mt-2 max-w-[90%] text-xs leading-relaxed text-muted opacity-100 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100">
            {project.concept}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

export function Portfolio() {
  const [active, setActive] = useState<Category>("Automotive");
  const projects = getProjectsByCategory(active);
  const pillsRef = useRef<HTMLDivElement>(null);

  // WAI-ARIA Tabs keyboard pattern: ←/→ move focus and select (automatic
  // activation — expected for a filter UI), Home/End jump to the ends.
  function onPillKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    const tabs = pillsRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    if (!tabs || tabs.length === 0) return;

    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    else if (e.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = tabs.length - 1;

    if (nextIndex === null) return;
    e.preventDefault();
    tabs[nextIndex].focus();
    setActive(CATEGORIES[nextIndex]);
  }

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden border-t border-line py-20 sm:py-28 lg:py-32"
    >
      <AmbientLights variant="violet-lead" />
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <span className="label text-blue">Full portfolio</span>
          <h2 className="mt-4 max-w-xl font-display text-display-md font-semibold">
            Browse by industry.
          </h2>
        </Reveal>

        {/* Category pills — horizontally scrollable on mobile instead of
           wrapping into a cramped multi-row block. Implements the WAI-ARIA
           Tabs pattern properly: roving tabindex (only the active pill is
           in the natural Tab order) plus ←/→/Home/End to move between
           pills, with automatic activation — arrow keys both move focus
           and filter, which is the expected behavior for a filter UI. */}
        <Reveal delay={0.1}>
          <div
            ref={pillsRef}
            role="tablist"
            aria-label="Filter portfolio by category"
            className="relative mt-12"
          >
            <div className="flex gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden">
              {CATEGORIES.map((cat, i) => {
                const isActive = cat === active;
                return (
                  <button
                    key={cat}
                    role="tab"
                    id={`tab-${cat}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${cat}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActive(cat)}
                    onKeyDown={(e) => onPillKeyDown(e, i)}
                    className={`group flex shrink-0 items-center gap-3 rounded-full border py-1.5 pl-1.5 pr-5 transition-all duration-500 ease-premium ${
                      isActive
                        ? "border-white/20 bg-card2 shadow-glow"
                        : "border-line bg-card/40 hover:border-white/15 hover:bg-card"
                    }`}
                  >
                    <IconTile icon={CATEGORY_ICONS[cat]} active={isActive} />
                    <span
                      className={`whitespace-nowrap text-sm font-medium transition-colors duration-500 ${
                        isActive ? "text-ink" : "text-muted group-hover:text-ink"
                      }`}
                    >
                      {cat}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Fade-out edge hints that the pill row scrolls horizontally
               on mobile — hidden once pills wrap on larger screens. */}
            <div className="pointer-events-none absolute right-0 top-0 h-full w-10 bg-gradient-to-l from-canvas to-transparent sm:hidden" aria-hidden="true" />
          </div>
        </Reveal>

        {/* Project grid — expands, stagger-slides in on category change */}
        <div
          className="mt-14"
          role="tabpanel"
          id={`panel-${active}`}
          aria-labelledby={`tab-${active}`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              variants={gridVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {projects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </motion.div>
          </AnimatePresence>

          {projects.length === 0 && (
            <p className="text-sm text-muted">More work in this category coming soon.</p>
          )}
        </div>
      </div>
    </section>
  );
}
