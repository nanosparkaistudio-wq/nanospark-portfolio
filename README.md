# NanoSpark AI Studio — Website

Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion.

**Adding your real content?** Skip straight to **[CONTENT_GUIDE.md](./CONTENT_GUIDE.md)**
— it explains exactly where videos, logos, thumbnails, and project info go.

## Structure

```
app/
  layout.tsx              → fonts, metadata, JSON-LD, reduced-motion config
  page.tsx                 → assembles the homepage (edit section order here)
  template.tsx               → page-transition wrapper (fades content in on navigation)
  globals.css                 → design tokens, grain texture, base styles
  work/[slug]/page.tsx          → project detail page, statically generated per project

components/
  sections/     → one file per page section (Hero, Portfolio, Contact, etc.)
  chrome/        → site-wide UI that isn't a "section" (cursor, loading screen)
  ui/             → small reusable primitives (Button, Reveal, IconTile, LogoBadge...)

lib/
  projects.ts    → SINGLE SOURCE OF TRUTH for every project. See its own
                     header comment, or CONTENT_GUIDE.md, for how to edit it.

public/
  showreel.mp4, showreel-poster.jpg   → homepage hero video
  portfolio/                            → poster + video (+ optional logo) per project
tailwind.config.ts   → colors, type scale, gradients, easing curves — all commented
```

### `components/sections/`
Navbar · Hero · FeaturedWork · Portfolio · Manifesto (typographic
interlude — breaks up the repeated eyebrow+heading+cards rhythm) ·
About · Services · WhyAiFirst (honest value props — was a fake-quote
Testimonials section, replaced for credibility; swap back in once you
have real client quotes) · Contact · ContactForm · Footer ·
ProjectExperience (cinematic player + sticky nav + keyboard controls) ·
ProjectDetails (brand/concept/creative direction/AI tools/production
notes) · RelatedProjects

### `components/chrome/`
CustomCursor (site-wide dot + ring cursor) · LoadingScreen (first-visit
loading screen, shown once per browser session)

### `components/ui/`
Button (magnetic hover) · Reveal (scroll-reveal wrapper used everywhere)
· IconTile (monochrome 3D-style icon for category pills) · AmbientLights
(floating gradient orbs with scroll parallax) · LogoBadge (real logo with
automatic monogram fallback)

## Before you deploy

1. Add your real videos, posters, and logos — see **CONTENT_GUIDE.md**.
2. Update the contact email and domain — checklist at the bottom of CONTENT_GUIDE.md.
3. Replace the placeholder testimonials in `components/sections/Testimonials.tsx`.

Until step 1 is done, video areas will show a "reel not found" message
instead of spinning forever — that's intentional, not a bug.

## Deploying from your phone (no PC needed)

1. Create a new GitHub repo, e.g. `nanospark-website`.
2. Upload this whole folder to it (GitHub mobile web upload, or the
   GitHub app — drag the folder in, commit).
3. Go to vercel.com → "Add New Project" → import that repo.
   Vercel auto-detects Next.js, installs dependencies, and builds
   in the cloud — you never need `npm install` locally.
4. Deploy. You'll get a live `.vercel.app` URL immediately, and can
   attach your own domain after.

## Project pages

Each `/work/<slug>` page has its own keyboard controls, not just clicks:
- `←` / `→` — previous / next project
- `Space` — play / pause (only when the video itself isn't focused,
  so it never fights with the native player controls)
- `Esc` — back to the portfolio grid

The sticky top bar is transparent over the player and fades in a glass
background once you scroll past it, Netflix-style.

## Accessibility & performance notes

- Every Framer Motion animation site-wide respects the OS "reduce
  motion" setting automatically (`MotionConfig` in `app/layout.tsx`).
- The homepage hero video also pauses itself if reduce-motion is on.
- Preview videos across Featured Work, Portfolio, and Related Projects
  only load once a card is actually hovered — not all at once on page load.
- Poster images use `next/image` for automatic lazy-loading and sizing.
- Skip-to-content link for keyboard users (appears on Tab).
- Mobile menu is a real trapped-focus dialog: Tab can't escape it while
  open, Esc closes it, and focus returns to the hamburger button after.
- Portfolio's category pills implement the full WAI-ARIA Tabs keyboard
  pattern (roving tabindex, ←/→/Home/End) — not just the ARIA role
  without the matching behavior.
- Custom cursor hides itself during keyboard navigation instead of
  sitting frozen mid-screen while you tab through the page.
- `faint` text color meets WCAG AA contrast (previously didn't).

## Design tokens (tailwind.config.ts)

- `canvas` #0B0B0B / `card` #171717 — base surfaces
- `blue` #3E7BFA, `violet` #8B5CF6 — reserved for gradients + hover states only
- Type: Space Grotesk (display), Inter (body), IBM Plex Mono (labels/data)
