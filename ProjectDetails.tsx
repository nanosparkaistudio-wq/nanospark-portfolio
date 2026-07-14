import { Reveal } from "../ui/Reveal";
import { LogoBadge } from "../ui/LogoBadge";
import type { Project } from "@/lib/projects";

export function ProjectDetails({ project }: { project: Project }) {
  return (
    <section className="relative border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-[1fr_1.6fr]">
          {/* Left column: identity */}
          <Reveal>
            <p className="label text-blue">{project.category}</p>
            <h1 className="mt-3 font-display text-display-lg font-semibold text-ink">
              {project.title}
            </h1>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted">
              <LogoBadge logo={project.logo} brand={project.brand} size={22} />
              {project.brand}
            </p>

            <p className="mt-8 text-sm leading-relaxed text-muted">
              {project.concept}
            </p>

            <div className="mt-10">
              <h2 className="label mb-3 text-faint">AI Tools Used</h2>
              <div className="flex flex-wrap gap-2">
                {project.aiTools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] text-muted"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right column: creative direction + production notes */}
          <div className="space-y-14">
            <Reveal delay={0.1}>
              <h2 className="label text-violet">Creative Direction</h2>
              <p className="mt-4 max-w-xl font-display text-xl font-medium leading-relaxed text-ink sm:text-2xl">
                {project.creativeDirection}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <h2 className="label text-faint">Production Notes</h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                {project.productionNotes}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
