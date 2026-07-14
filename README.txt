This is the ONLY asset folder the site needs — FeaturedWork, the full
Portfolio grid, and every /work/<slug> page all pull from here.

/public/portfolio/<slug>.jpg          - poster frame (shown by default)
/public/portfolio/<slug>.mp4          - short muted loop, plays on hover
                                          and in the full player on the
                                          project's own page
/public/portfolio/logos/<slug>.png    - optional brand logo (transparent
                                          PNG or SVG recommended). If you
                                          skip this, a clean monogram
                                          badge is shown automatically
                                          instead — nothing breaks.

Every filename must match the `slug` field for that project in
lib/projects.ts exactly. Current slugs:

  driftline, torque-90, voltedge, pulse-earbuds, crispbyte, brewhouse,
  homeaura, coolwave, likooria-binash, neuroclean, paynova, ledgerly,
  purelin, freshfold

To add, remove, or rename a project: edit lib/projects.ts. That file is
the single source of truth — the grid, pills, and detail pages all
update automatically. Full instructions: /CONTENT_GUIDE.md
