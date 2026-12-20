# Djuppe documentation audit — 2026-12-20

Type: audit  
Status: complete  
Last verified: 2026-12-20 at `d3628fe`  
Remediation plan: [plans/DOCS_REORG.md](../plans/DOCS_REORG.md)

**Auditor:** Claude Code, directed by the operator.  
**Baseline:** `main` at `d3628fe`, clean tree. All line numbers refer to that commit.  
**Scope:** All 14 tracked Markdown files. The HTML mockups and captures in `research/` were not audited.

This record lists what was found, as found. Remediation is tracked in the plan. Numbering starts at DA-06 because the [palette audit](2026-12-20_PALETTE_AUDIT.md) uses DA-01 to DA-05.

## Method

Ground truth was the code and its behavior.

- **Code read:** site data, the project and gallery registries, the hero, homepage, root layout, robots, sitemap, manifest, project route, share-image route and font loader, the color allowlist, and the preview scripts' options and environment reads.
- **Checks:** `npm run lint` and `npm run typecheck` exited 0, and `npm test` passed 45 of 45. They ran in the working tree, which was clean at the baseline, not in a separate worktree. `npm run build` was not run.
- **Links:** 121 relative links and their heading anchors were checked by script. One was broken (DA-15). Line anchors in the closed palette plan and audit record an earlier commit and were not treated as findings.
- **Live site, read-only:** the homepage at [djuppe.art](https://djuppe.art/) and `/images/projects/README.md`.
- **History:** `git log` for removed code.

All Markdown files were read in full. Past changelog entries were read but not each checked against code.

**Severity:** **High**, following the doc could cause an unsafe action or a security claim is false. **Medium**, wrong status, next step or instructions. **Low**, stale wording, broken links or cosmetic drift.

## System state observed at baseline

- No CI configuration and no `CODEOWNERS`. No Next.js server was running locally.
- No code reads a document at runtime. Code comments cite `plans/PALETTE_ROLLOUT.md` in `app/_palette/palette.ts` and three preview scripts.
- The live homepage returned 200.

## Findings

### DA-06 — README describes homepage copy that no longer exists (Medium)

- **Doc says:** `README.md:35` — `statement.lead` and `statement.emphasis` in `data/site.ts` set a two-line homepage headline, with an `intro` paragraph below. `README.md:37` — `.hero-copy` in `app/globals.css` outlines that text.
- **Actually:** `data/site.ts` has no `statement` or `intro`, and nothing defines or uses `.hero-copy`. `04adca2` removed them.
- **Impact:** A content edit following the README has nothing to edit.

### DA-07 — README's before-launch checklist is stale (Medium)

- **Doc says:** `README.md:93` — replace the placeholder domain, email, Instagram URL, portrait and location before launch, updating the domain in `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts` and `app/page.tsx`.
- **Actually:** The site is live. The layout, sitemap and robots derive the domain from `site.url` in `data/site.ts`, and the portrait and location are in place. Two placeholders remain and are live: `studio@djuppe.example` (`data/site.ts:11`) and the structured-data URL `https://djuppe.example` (`app/page.tsx:16`).
- **Impact:** Two real defects read as pre-launch notes, and three of the four files named need no domain edit.

### DA-08 — README says color migration is still under way (Low)

- **Doc says:** `README.md:47` — the allowlist lists files that have not moved to the palette yet, and the rollout plan tracks that work.
- **Actually:** `pending` in `tests/colorAllowlist.ts` is empty, and the plan is closed.
- **Impact:** A reader looks for migration work that is finished.

### DA-09 — README counts two galleries (Low)

- **Doc says:** `README.md:65` — the two galleries share navigation and the viewer in `ProjectGallery.tsx`.
- **Actually:** Flowers, Steel and stone, and Workshop & fabrication all use `ProjectGallery`.
- **Impact:** A change to the shared component looks narrower than it is.

### DA-10 — Font README names one of two share-image routes (Low)

- **Doc says:** `assets/fonts/README.md:3` — the fonts are used only by `app/opengraph-image.tsx`.
- **Actually:** `app/work/[slug]/opengraph-image.tsx` also loads them, through `app/_brand/fonts.ts`.
- **Impact:** Removing or renaming a font could be checked against the homepage card alone.

### DA-11 — An internal note is published on the live site (Low)

- **Doc says:** `public/images/projects/README.md` is a note for whoever adds project images.
- **Actually:** `https://djuppe.art/images/projects/README.md` returns 200 as `text/markdown`, because it sits under `public/`.
- **Impact:** Anyone can download it. It holds no secrets.

### DA-12 — The original build plan does not say what replaced it (Low)

- **Doc says:** `PLAN.md:5` specifies a furnace-black canvas, and `PLAN.md:14` a static fallback for the ribbon.
- **Actually:** The palette rollout replaced the near-black surfaces (A3) and retired the drawn fallback (A17). Only `plans/README.md:18` marks the file as historical.
- **Impact:** Opened on its own, it reads as the current design direction.

### DA-13 — Preview tool README is labeled open and undersells the tool (Low)

- **Doc says:** `scripts/palette-preview/README.md:4` — `Status: open`. Line 7 calls it the R1 preview tool.
- **Actually:** The rollout is closed, and `verify.mjs` checks released builds. `live.mjs:208` also reads `START=viewer`, which the README does not mention.
- **Impact:** The status suggests unfinished work, and the lasting use of the tool is easy to miss.

### DA-14 — Two palette documents say `map.mjs` holds preview roles (Low)

- **Doc says:** `research/palette/role-map-proposal.md:7` — the preview tool applies the roles from `map.mjs`. `plans/PALETTE_ROLLOUT.md:133` — `map.mjs` previews the surfaces not yet converted.
- **Actually:** `scripts/palette-preview/map.mjs` holds only palette names and labels. Roles are in `app/_palette/palette.ts`.
- **Impact:** A reader looks for role definitions in the wrong file.

### DA-15 — Palette audit links to a removed file (Low)

- **Doc says:** `audits/2026-12-20_PALETTE_AUDIT.md:44` links to `components/three/ForgeFallback.tsx`.
- **Actually:** `cbcea5c` deleted the file (A17).
- **Impact:** A broken link in a kept record.
