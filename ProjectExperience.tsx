"use client";

// Cinematic player + sticky nav for each /work/<slug> page. Owns all the
// interactive behavior that has to live on the client: keyboard shortcuts,
// scroll-based sticky bar opacity, and the video loading/error states.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/lib/projects";

export function ProjectExperience({
  project,
  prev,
  next,
}: {
  project: Project;
  prev: Project;
  next: Project;
}) {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const { scrollY } = useScroll();
  const navOpacity = useTransform(scrollY, [0, 240], [0, 1]);

  // Keyboard navigation: ←/→ switch projects, Space toggles playback, Esc exits.
  // Skipped entirely while the <video> element itself has focus — it has
  // its own native space/arrow-key handling for play/pause and seeking,
  // and running both at once causes them to visibly fight each other.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (document.activeElement === videoRef.current) return;

      if (e.key === "ArrowRight") {
        router.push(`/work/${next.slug}`);
      } else if (e.key === "ArrowLeft") {
        router.push(`/work/${prev.slug}`);
      } else if (e.key === "Escape") {
        router.push("/#portfolio");
      } else if (e.key === " ") {
        e.preventDefault();
        const v = videoRef.current;
        if (!v) return;
        v.paused ? v.play() : v.pause();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router, next.slug, prev.slug]);

  return (
    <>
      {/* Sticky nav — transparent at top, fades in a glass bar on scroll */}
      <div className="fixed inset-x-0 top-0 z-50">
        <motion.div style={{ opacity: navOpacity }} className="absolute inset-0 glass border-b border-line" />
        <div className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/#portfolio"
            className="label inline-flex items-center gap-2 text-ink transition-colors duration-300 hover:text-blue"
          >
            <ArrowLeft size={14} />
            Portfolio
          </Link>

          <motion.span
            style={{ opacity: navOpacity }}
            className="hidden font-display text-sm font-medium text-ink sm:block"
          >
            {project.title}
          </motion.span>

          <div className="flex items-center gap-1">
            <Link
              href={`/work/${prev.slug}`}
              aria-label={`Previous project: ${prev.title}`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-colors duration-300 hover:border-white/20 hover:text-ink"
            >
              <ChevronLeft size={14} />
            </Link>
            <Link
              href={`/work/${next.slug}`}
              aria-label={`Next project: ${next.title}`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-colors duration-300 hover:border-white/20 hover:text-ink"
            >
              <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* Cinematic player */}
      <section ref={playerRef} className="relative flex min-h-[100svh] items-center justify-center overflow-hidden pt-24">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-video w-full overflow-hidden rounded-2xl border border-line bg-card shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)] sm:rounded-3xl"
          >
            {/* Loading shimmer */}
            <AnimatePresence>
              {isLoading && !hasError && (
                <motion.div
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 z-10 flex items-center justify-center bg-card"
                >
                  <div className="absolute inset-0 animate-pulse bg-[radial-gradient(circle_at_50%_50%,rgba(62,123,250,0.08),transparent_65%)]" />
                  <div className="flex flex-col items-center gap-3">
                    <div className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-blue" />
                    <span className="label text-faint">Loading reel</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Friendly fallback if the video asset hasn't been added yet
               (see CONTENT_GUIDE.md) — avoids an infinite spinner */}
            {hasError && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-card px-6 text-center">
                <span className="label text-faint">Reel not found</span>
                <p className="max-w-xs text-xs text-muted">
                  Add {project.video} to your /public folder — see CONTENT_GUIDE.md.
                </p>
              </div>
            )}

            <video
              ref={videoRef}
              src={project.video}
              poster={project.poster}
              controls
              playsInline
              onLoadedData={() => setIsLoading(false)}
              onError={() => {
                setIsLoading(false);
                setHasError(true);
              }}
              className="h-full w-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 hidden items-center justify-between px-1 font-mono text-[11px] text-faint sm:flex"
          >
            <span>SPACE to play/pause</span>
            <span>← → to browse · ESC to exit</span>
          </motion.div>
        </div>
      </section>
    </>
  );
}
