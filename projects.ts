/**
 * SINGLE SOURCE OF TRUTH for every project on the site.
 *
 * Everything reads from this one file: the homepage Featured Work strip,
 * the full Portfolio grid + category pills, each /work/<slug> page, and
 * the Related Projects shown on those pages.
 *
 * To add a project:
 *   1. Add an entry to PROJECTS below (copy an existing one as a template).
 *   2. Drop matching files at /public/portfolio/<slug>.jpg + .mp4
 *      (see /public/portfolio/README.txt and CONTENT_GUIDE.md).
 *   3. That's it — no other file needs to change.
 *
 * To add a new category: add it to both `Category` and `CATEGORIES` below,
 * then add a matching icon in components/sections/Portfolio.tsx's
 * CATEGORY_ICONS map.
 */

export type Category =
  | "Automotive"
  | "Electronics"
  | "Food & Beverage"
  | "Home Appliances"
  | "Cosmetics"
  | "Banking & Fintech"
  | "Household Products";

export const CATEGORIES: Category[] = [
  "Automotive",
  "Electronics",
  "Food & Beverage",
  "Home Appliances",
  "Cosmetics",
  "Banking & Fintech",
  "Household Products",
];

export type Project = {
  slug: string;
  title: string;
  brand: string;
  category: Category;
  concept: string;
  creativeDirection: string;
  aiTools: string[];
  productionNotes: string;
  poster: string;
  video: string;
  /** Optional brand logo — /portfolio/logos/<slug>.png. Falls back to a
   *  monogram badge (auto-generated from `brand`) if omitted or if the
   *  file fails to load, so this is always safe to leave unset. */
  logo?: string;
  /** Shown in the homepage "Featured Work" strip. Keep this to ~6 projects. */
  featured?: boolean;
};

const DEFAULT_TOOLS = ["Gemini", "Google Flow / Veo", "CapCut"];

// Swap poster/video paths with your real exports. Filenames map to
// /public/portfolio/<slug>.jpg and .mp4 — see /public/portfolio/README.txt
export const PROJECTS: Project[] = [
  {
    slug: "driftline",
    title: "Driftline",
    brand: "Driftline Motors",
    category: "Automotive",
    featured: true,
    concept: "A city car spot built around one long, unbroken sense of motion.",
    creativeDirection:
      "One continuous camera move standing in for a whole city drive — no cuts on the car itself, only on the world moving past it.",
    aiTools: DEFAULT_TOOLS,
    productionNotes:
      "Generated in six linked scenes with matched camera speed and lighting, then stitched into a single unbroken pass in the edit.",
    poster: "/portfolio/driftline.jpg",
    video: "/portfolio/driftline.mp4",
  },
  {
    slug: "torque-90",
    title: "Torque 90",
    brand: "Torque Auto",
    category: "Automotive",
    concept: "Engine detail shots cut to the rhythm of a heartbeat.",
    creativeDirection:
      "Macro-first: pistons, gauges, and chrome edited to a pulse rather than a soundtrack, so the engine feels alive before the reveal.",
    aiTools: DEFAULT_TOOLS,
    productionNotes:
      "Built from tight macro prompts with locked lighting references across every clip to keep metal and chrome consistent.",
    poster: "/portfolio/torque-90.jpg",
    video: "/portfolio/torque-90.mp4",
  },
  {
    slug: "voltedge",
    title: "VoltEdge",
    brand: "VoltEdge",
    category: "Electronics",
    featured: true,
    concept: "A charger spot that treats power delivery like a light show.",
    creativeDirection:
      "Power flow visualized as light traveling through the product, timed to land exactly on the beat of the voiceover.",
    aiTools: DEFAULT_TOOLS,
    productionNotes:
      "Light-trail elements generated separately and composited in CapCut over the base product plates for precise timing control.",
    poster: "/portfolio/voltedge.jpg",
    video: "/portfolio/voltedge.mp4",
  },
  {
    slug: "pulse-earbuds",
    title: "Pulse",
    brand: "Pulse Audio",
    category: "Electronics",
    concept: "Sound made visible — waveforms built into every cut.",
    creativeDirection:
      "Every transition is shaped like a waveform, so the edit itself feels like it's listening to the product.",
    aiTools: DEFAULT_TOOLS,
    productionNotes:
      "Waveform-shaped wipes built as a reusable transition template, applied consistently across all seven scenes.",
    poster: "/portfolio/pulse-earbuds.jpg",
    video: "/portfolio/pulse-earbuds.mp4",
  },
  {
    slug: "crispbyte",
    title: "CrispByte",
    brand: "CrispByte Foods",
    category: "Food & Beverage",
    featured: true,
    concept: "Texture-first food photography pushed into motion.",
    creativeDirection:
      "Every shot chosen for texture over composition — steam, crunch, and crumble carry the spot more than any wide shot does.",
    aiTools: DEFAULT_TOOLS,
    productionNotes:
      "Multiple takes generated per hero shot to select the single clip with the cleanest texture detail before editing began.",
    poster: "/portfolio/crispbyte.jpg",
    video: "/portfolio/crispbyte.mp4",
  },
  {
    slug: "brewhouse",
    title: "Brewhouse No. 4",
    brand: "Brewhouse",
    category: "Food & Beverage",
    concept: "A slow-poured coffee spot shot like a morning ritual.",
    creativeDirection:
      "Paced deliberately slow against category convention — the product earns attention through patience, not urgency.",
    aiTools: DEFAULT_TOOLS,
    productionNotes:
      "Extended pour sequence built using Flow's Extend feature to maintain one continuous liquid motion across the full shot.",
    poster: "/portfolio/brewhouse.jpg",
    video: "/portfolio/brewhouse.mp4",
  },
  {
    slug: "homeaura",
    title: "HomeAura",
    brand: "HomeAura",
    category: "Home Appliances",
    featured: true,
    concept: "A quiet kitchen appliance spot, paced like an interior design film.",
    creativeDirection:
      "Shot like architecture, not a product demo — the appliance sits inside a considered room rather than a white void.",
    aiTools: DEFAULT_TOOLS,
    productionNotes:
      "Consistent room and lighting references reused across every scene to hold a single cohesive interior throughout.",
    poster: "/portfolio/homeaura.jpg",
    video: "/portfolio/homeaura.mp4",
  },
  {
    slug: "coolwave",
    title: "CoolWave",
    brand: "CoolWave Appliances",
    category: "Home Appliances",
    concept: "A refrigeration spot built entirely around temperature and light.",
    creativeDirection:
      "Cool and warm light used as the only visual contrast device — no graphics, just temperature read through color.",
    aiTools: DEFAULT_TOOLS,
    productionNotes:
      "Color grade pushed further in CapCut post to sharpen the warm-to-cool contrast established at generation time.",
    poster: "/portfolio/coolwave.jpg",
    video: "/portfolio/coolwave.mp4",
  },
  {
    slug: "likooria-binash",
    title: "Likooria Binash",
    brand: "Likooria",
    category: "Cosmetics",
    featured: true,
    concept: "A women's wellness spot balancing clinical trust with warmth.",
    creativeDirection:
      "A single character arc carries the whole spot, so trust is built through a story beat rather than a claims list.",
    aiTools: DEFAULT_TOOLS,
    productionNotes:
      "Character consistency locked across every scene using matched reference prompts, with dialogue timed to natural pacing.",
    poster: "/portfolio/likooria-binash.jpg",
    video: "/portfolio/likooria-binash.mp4",
  },
  {
    slug: "neuroclean",
    title: "Neuroclean",
    brand: "Neuroclean",
    category: "Cosmetics",
    concept: "A relief-focused product story told through a single character arc.",
    creativeDirection:
      "Discomfort dramatized through a character-driven cold open, resolved by the product rather than a narrator.",
    aiTools: DEFAULT_TOOLS,
    productionNotes:
      "A custom villain-character concept generated for the cold open, scripted with precise dialogue timing constraints per scene.",
    poster: "/portfolio/neuroclean.jpg",
    video: "/portfolio/neuroclean.mp4",
  },
  {
    slug: "paynova",
    title: "PayNova",
    brand: "PayNova",
    category: "Banking & Fintech",
    featured: true,
    concept: "A payments app spot that makes an interface feel cinematic.",
    creativeDirection:
      "UI motion treated like a product detail shot — the interface is lit and framed the same way a product would be.",
    aiTools: DEFAULT_TOOLS,
    productionNotes:
      "Screen UI sequences generated separately from lifestyle plates, then composited together for a seamless hand-to-screen cut.",
    poster: "/portfolio/paynova.jpg",
    video: "/portfolio/paynova.mp4",
  },
  {
    slug: "ledgerly",
    title: "Ledgerly",
    brand: "Ledgerly Bank",
    category: "Banking & Fintech",
    concept: "Trust, built in thirty seconds, without a single stock handshake shot.",
    creativeDirection:
      "Every category cliché deliberately avoided — trust is built through pacing and light, not a boardroom handshake.",
    aiTools: DEFAULT_TOOLS,
    productionNotes:
      "Shot list written first as a strict no-cliché brief, then used to constrain every generation prompt in the sequence.",
    poster: "/portfolio/ledgerly.jpg",
    video: "/portfolio/ledgerly.mp4",
  },
  {
    slug: "purelin",
    title: "Purelin",
    brand: "Purelin Home",
    category: "Household Products",
    concept: "A cleaning product spot shot like a before/after film transition.",
    creativeDirection:
      "One hard match-cut carries the entire message — before and after in a single transition, no supporting graphics needed.",
    aiTools: DEFAULT_TOOLS,
    productionNotes:
      "Before/after plates generated with matched camera position so the match-cut aligns pixel-for-pixel in the edit.",
    poster: "/portfolio/purelin.jpg",
    video: "/portfolio/purelin.mp4",
  },
  {
    slug: "freshfold",
    title: "FreshFold",
    brand: "FreshFold",
    category: "Household Products",
    concept: "A laundry care spot built around fabric texture in motion.",
    creativeDirection:
      "Fabric movement in slow motion stands in for the entire product argument — softness shown, never stated.",
    aiTools: DEFAULT_TOOLS,
    productionNotes:
      "Slow-motion fabric passes generated at higher shot duration then re-timed in CapCut for the final cut's pacing.",
    poster: "/portfolio/freshfold.jpg",
    video: "/portfolio/freshfold.mp4",
  },
];

export function getFeaturedProjects() {
  return PROJECTS.filter((p) => p.featured);
}

export function getProjectsByCategory(category: Category) {
  return PROJECTS.filter((p) => p.category === category);
}

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getRelatedProjects(project: Project, count = 3) {
  const sameCategory = PROJECTS.filter(
    (p) => p.category === project.category && p.slug !== project.slug
  );
  const rest = PROJECTS.filter(
    (p) => p.category !== project.category && p.slug !== project.slug
  );
  return [...sameCategory, ...rest].slice(0, count);
}

export function getAdjacentProjects(project: Project) {
  const index = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  return { prev, next };
}
