# Content Guide — Where Everything Goes

This is the one file to read before you start replacing placeholder
content with your real work. Everything on the site is driven from a
small number of places — there is no CMS and nothing is hidden in
component code.

---

## 1. Project information (titles, concepts, categories, etc.)

**File: `lib/projects.ts`**

This is the single source of truth for every commercial on the site.
One object per project, shaped like this:

```ts
{
  slug: "driftline",              // used in the URL: /work/driftline
  title: "Driftline",
  brand: "Driftline Motors",
  category: "Automotive",          // must be one of the 7 categories below
  concept: "A city car spot built around one long, unbroken sense of motion.",
  creativeDirection: "One continuous camera move standing in for a whole city drive...",
  aiTools: ["Gemini", "Google Flow / Veo", "CapCut"],
  productionNotes: "Generated in six linked scenes with matched camera speed...",
  poster: "/portfolio/driftline.jpg",
  video: "/portfolio/driftline.mp4",
  logo: "/portfolio/logos/driftline.png",   // optional — see section 3
  featured: true,                            // optional — shows it in the homepage strip
}
```

**To add a project:** copy an existing object, change every field, add
matching files to `/public/portfolio` (section 2). The homepage
Portfolio grid, category pills, and the new `/work/<slug>` page are all
generated from this automatically — no other file needs to change.

**To remove a project:** delete its object. Its page stops being
generated on the next build.

**To add a new category:** add it in two places —
`export type Category` and `export const CATEGORIES` — both near the
top of `lib/projects.ts`. Then add a matching icon for it in
`components/sections/Portfolio.tsx`, in the `CATEGORY_ICONS` object
(any icon from lucide-react works — see lucide.dev/icons).

The 7 categories currently set up: **Automotive, Electronics, Food &
Beverage, Home Appliances, Cosmetics, Banking & Fintech, Household
Products.**

---

## 2. Commercial videos & thumbnails

**Folder: `/public/portfolio/`**

For each project, add two files named exactly after its `slug`:

```
/public/portfolio/driftline.jpg     ← poster frame (shown before hover/play)
/public/portfolio/driftline.mp4     ← the actual commercial
```

The same `.mp4` is used in three places automatically: the hover
preview on the homepage, the hover preview in the full portfolio grid,
and the full player on that project's own page — so you only ever
upload one video file per project.

**Poster frame tips:**
- Export a still frame from the first ~1 second of the video — this is
  what visitors see before they hover or press play.
- 1080×1350px (4:5) or similar works best; the cards crop to a 4:5 box.
- Keep it under ~300KB — it loads immediately, unlike the video.

**Video tips:**
- Keep hover-preview clips short and light. They autoplay muted the
  moment someone hovers, so file size directly affects how instant that
  feels — aim under 5MB per clip if you can.
- Compress with Handbrake, CapCut's own export settings, or similar
  before uploading — the browser does no compression for you.
- The homepage hero also needs its own file (see section 4).

---

## 3. Brand logos

**Folder: `/public/portfolio/logos/`**

This is optional. If you add:

```
/public/portfolio/logos/driftline.png
```

...and set `logo: "/portfolio/logos/driftline.png"` on that project in
`lib/projects.ts`, the real logo appears on every card and on the
project's own page. **If you skip this entirely, nothing breaks** — a
clean monogram badge (e.g. "DM" for Driftline Motors) is generated
automatically from the `brand` field instead.

**Logo file tips:**
- Transparent background PNG or SVG.
- Roughly square (the badge is a circle — logos get center-cropped
  slightly, so avoid logos with important detail right at the edges).
- If a logo file is missing or fails to load, the site falls back to
  the monogram badge automatically — you can add logos gradually,
  project by project, with zero risk of a broken image showing.

---

## 4. Homepage hero video

**Files: `/public/showreel.mp4` and `/public/showreel-poster.jpg`**

The full-screen video at the very top of the homepage. This should be
your best 15–30 seconds — a highlight reel cut together from your
strongest commercials, not a single full spot. It autoplays muted and
loops, so keep it visually striking even with no sound.

- `showreel-poster.jpg` is the fallback frame shown while the video
  loads (and on the rare browser that blocks autoplay).
- Compress this one more aggressively than project clips — it's the
  very first thing that loads on the site, so its file size directly
  affects how fast the whole page feels.

---

## 5. Site-wide details worth updating before launch

These are hardcoded in a couple of places and easy to miss:

| What | Where |
|---|---|
| Contact email | `components/sections/Contact.tsx`, `components/sections/Footer.tsx`, `app/layout.tsx` (JSON-LD) |
| Site domain (for SEO tags) | `app/layout.tsx` → `metadataBase` |
| Favicon | Replace `/public/favicon.ico` |
| Testimonials | `components/sections/Testimonials.tsx` — currently placeholder quotes, clearly marked. Swap in real ones as you collect them; don't leave placeholders live at launch. |

---

## Quick checklist before you deploy

- [ ] Every project in `lib/projects.ts` has a real `.jpg` + `.mp4` in `/public/portfolio`
- [ ] `showreel.mp4` + `showreel-poster.jpg` added to `/public`
- [ ] Logos added where you have them (optional, but worth doing for your best clients)
- [ ] Contact email updated in all 3 locations above
- [ ] Placeholder testimonials replaced or the section removed from `app/page.tsx`
- [ ] `metadataBase` in `app/layout.tsx` updated to your real domain
