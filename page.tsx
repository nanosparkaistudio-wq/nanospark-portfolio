// Individual project page — one route per commercial (/work/<slug>).
// Statically generated at build time for every slug in lib/projects.ts,
// so adding a project there automatically creates its page — no routing
// changes needed here.
import { notFound } from "next/navigation";
import {
  PROJECTS,
  getProjectBySlug,
  getRelatedProjects,
  getAdjacentProjects,
} from "@/lib/projects";
import { ProjectExperience } from "@/components/sections/ProjectExperience";
import { ProjectDetails } from "@/components/sections/ProjectDetails";
import { RelatedProjects } from "@/components/sections/RelatedProjects";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

// Pre-renders every project as a static page at build time (fast, cheap,
// and SEO-friendly — no server round trip needed per project view).
export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  if (!project) return {};
  return {
    title: `${project.title} — NanoSpark AI Studio`,
    description: project.concept,
    openGraph: {
      title: `${project.title} — NanoSpark AI Studio`,
      description: project.concept,
      images: [{ url: project.poster }],
      type: "video.other",
    },
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const related = getRelatedProjects(project);
  const { prev, next } = getAdjacentProjects(project);

  return (
    <main id="main" className="relative">
      <ProjectExperience project={project} prev={prev} next={next} />
      <ProjectDetails project={project} />
      <RelatedProjects projects={related} />
      <Contact />
      <Footer />
    </main>
  );
}
