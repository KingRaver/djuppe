# Djuppe site-wide palette rollout

Type: plan  
Status: open  
Last verified: 2026-12-20 at `c7037b9`  
Source audit: [audits/2026-12-20_PALETTE_AUDIT.md](../audits/2026-12-20_PALETTE_AUDIT.md)

**Goal:** Give every Djuppe page and user-facing surface a cohesive color system with Blue & Limestone as the default and Slate & Chalk as the alternate.

**Scope:** Palette roles, reusable implementation, all site pages and interactions, rendered hero artwork, browser chrome, generated share and install assets, and whole-site verification. Preserve project photography, layouts, and the original build plan.

## Agreed decisions (operator, 2026-12-20)

| # | Decision |
|---|---|
| A1 | Blue & Limestone opens by default. One named palette switch changes it to Slate & Chalk and back. |
| A2 | Both palettes must work across the entire site. Use five colors as substantial surfaces, with enough range to distinguish the hero, gallery, project panels, Process, and Contact. |
| A3 | The rejected near-black surfaces and bright orange treatments should be replaced. Retain the approved blue, slate, and violet roles. |
| A4 | Every phase is verified against the full site. Use the actual layouts, imagery, and project routes to approve the visual direction. |
| A5 | The original `PLAN.md` is the record of the completed build. The palette rollout has its own plan in the Claude `docs-reorg` format. |
| A6 | Palette plans and drafts belong in `plans/`, and dated audit evidence belongs in `audits/`. |

## Folder purposes

| Folder | Holds | Question it answers |
|---|---|---|
| `plans/` | The rollout sequence, current checklist status, and verification evidence | What is being built, and what is verified? |
| `audits/` | Dated findings observed in code and on the deployed site | What did the baseline show? |

## Label header

Each document starts with its `Type`, `Status`, and `Last verified` fields. The plan links to its source audit, and the audit links to the remediation plan. Record phase progress and dated `Verified:` lines in this plan. Keep audit findings as observed and record any later correction with a dated note and finding ID.

## Constraints found during planning

Verified against local commit `c7037b9` and the [deployed audit](../audits/2026-12-20_PALETTE_AUDIT.md).

1. **Static work routes.** The detail and project share routes derive from the work registry with `generateStaticParams()`. Keep public paths, metadata, and static rendering. Restore a saved palette ahead of first paint without making the site request-dependent. [Work route](../app/work/%5Bslug%5D/page.tsx#L18) · [Project share route](../app/work/%5Bslug%5D/opengraph-image.tsx#L17)
2. **Two navigation and viewer paths.** The three dedicated gallery routes own their headers, and two viewer implementations provide responsive controls and direct image links. Use one palette state across navigation variants and preserve native viewer behavior. [Site navigation](../components/Navigation.tsx#L22) · [Shared project gallery](../components/sections/ProjectGallery.tsx) · [Full-frame viewer](../components/ui/GalleryFrame.tsx)
3. **Multiple color renderers.** CSS, the SVG fallback, the WebGL scene, and generated images need access to approved palette roles. Use one source for named sRGB colors and document renderer-specific conversion. [Hero](../components/sections/Hero.tsx) · [Shader](../components/three/forgeShaders.ts#L60) · [Generated brand values](../app/_brand/tokens.ts)
4. **External asset limits.** Preserve 1200 × 630 Open Graph cards, the existing roughly 600 KB size budget, icon dimensions, and maskable safe areas. Use a deterministic default palette for public assets. [Manifest](../app/manifest.ts) · [Share-card size history](../CHANGELOG.md#L39)
5. **Current project checks.** Use `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` as the repository gates. Run the full-site matrix below on the actual revision for each phase. [Package scripts](../package.json#L9)

### Palette reference for the full-site design pass

The [selected prototype](http://127.0.0.1:4137/palette-preview.html) established these five pairs. R1 assigns shared chrome, utility surfaces, interaction states, and art roles against full pages and original project photographs.

| Surface | Blue & Limestone background / text | Slate & Chalk background / text |
|---|---|---|
| Hero | Blue `#476A87` / Limestone `#F1E8D2` | Slate `#303D46` / Chalk `#E8E7DF` |
| Gallery | Limestone `#F1E8D2` / Slate `#303D46` | Chalk `#E8E7DF` / Slate `#303D46` |
| Project panels | Slate `#303D46` / Limestone `#F1E8D2` | Blue `#476A87` / Chalk `#E8E7DF` |
| Process | Putty `#C7C7B9` / Slate `#303D46` | Violet `#68506F` / Chalk `#E8E7DF` |
| Contact | Lichen `#56654F` / Limestone `#F1E8D2` | Mist `#CBD3D6` / Slate `#303D46` |

## File mapping

| File | Type | Action |
|---|---|---|
| [`PLAN.md`](../PLAN.md) | Historical build plan | Stays at the root, with its original contents and links. |
| [`plans/PALETTE_ROLLOUT_CHECKLIST.md`](PALETTE_ROLLOUT_CHECKLIST.md) | Earlier draft | Moved into `plans/` and labeled superseded. Relative links were adjusted for its new location. |
| `plans/PALETTE_ROLLOUT.md` | Open plan | Owns palette implementation progress and verification. |
| [`audits/2026-12-20_PALETTE_AUDIT.md`](../audits/2026-12-20_PALETTE_AUDIT.md) | Completed audit | Preserves baseline findings from deployed behavior and code. |

### New files

| Path | Built from |
|---|---|
| `audits/2026-12-20_PALETTE_AUDIT.md` | The deployed baseline and local palette, route, and asset ownership inspected at `c7037b9`. |
| `plans/PALETTE_ROLLOUT.md` | The prior checklist, prototype palette pairs, operator decisions A1–A6, and findings DA-01–DA-05. |
| `plans/README.md`, `audits/README.md` | Indexes of documents and their header statuses. |

## Phases

Each implementation phase has one commit and PR and four gates. **Writes:** review the phase diff against its scope. **References:** verify source links, palette consumers, routes, and assets touched by the phase. **Tests:** run the repository checks and the matrix below. **Docs:** record commands, URLs, viewport results, screenshots or assertions, and any deviation as dated `Verified:` lines. Update `Last verified` and the changelog when landing each phase.

### Full-site verification matrix

Run on the exact build under review. Until the switch is connected, use a test-only palette override. Compare both palettes at 1440 px and 390 px once they are renderable. During the migration, record still-unconverted surfaces in the results and keep their tasks open.

| Coverage | Checks |
|---|---|
| All routes | Reconcile the build’s sitemap with the work registry. Capture `/`, `/work/observation-tower`, `/work/quinta-mira-rio`, `/work/white-folded-sculpture`, `/work/illuminated-lattice`, `/work/stone-displays`, `/work/workshop-and-fabrication`, `/work/flowers`, and an invalid work slug. Check 320 px on the homepage and every project template. Include newly published routes from the registry. |
| Homepage | Review all seven sections and their color transitions. Check expanded and condensed nav, mobile menu, Selected Work and the works register, Material Intelligence stage changes, Process, Capabilities, and Contact. Inspect moving hero highlights, reduced motion, and the WebGL-disabled fallback. |
| Project states | Check image surrounds, captions, route headers, section anchors, next-project/register links, and footers. Open both viewer types, exercise keyboard focus and Escape, step each multi-image gallery, and verify direct image access with JavaScript disabled. |
| Contrast and interaction | Check text against adjacent surfaces and image overlays. Use 4.5:1 for ordinary text, 3:1 for qualifying large text, and 3:1 for required control and focus indicators. Include hover, active, selected, and keyboard focus states. Use visible labels or state cues alongside color. [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [WCAG non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) |
| Browser and generated assets | Check fresh load, reload, direct routes, browser back/forward, persisted preference, system color settings, metadata and canonical URLs, manifest, robots, icons, and advertised Open Graph assets. Check small share previews. Repeat mobile switching and template rendering in Safari/WebKit before release. |

### [ ] R0 — Adopt the palette rollout plan

- [ ] Confirm the rollout scope, the full-site release gate, and the R1 design decision in Q1.
- [ ] Approve the sequence and use this plan as the sole progress record.

### [ ] R1 — Approve the roles on the actual site

- [x] Establish the deployed baseline.
  - Verified: 2026-12-20. Eight public routes and the branded 404 at desktop and phone widths, both dialog types, direct no-JavaScript image links, both homepage motion paths, share images and icons. Local tests passed 5/5 and typecheck exited 0. [Source audit](../audits/2026-12-20_PALETTE_AUDIT.md#system-state-observed-at-baseline)
- [ ] Map both palettes across all seven homepage sections, all project templates, navigation, menus, viewers, and the 404. Review the existing cream galleries with their original photographs and define permitted artwork exceptions. (DA-01, DA-02, DA-03, DA-04)
- [ ] Capture both palettes against the full matrix and record approved surface/text assignments and interaction roles before migrating components.

### [ ] R2 — Establish the shared palette contract

- [ ] Define shared sRGB primitives and semantic surface/text pairs, plus roles for muted text, links, focus, active and selected controls, separators, and dialog backdrops. Use the same required roles in both palettes. (DA-01, DA-02)
- [ ] Set Blue & Limestone in the initial document. Restore a valid saved choice before visible paint and retain the default if storage or JavaScript is unavailable. Preserve static work rendering and validate cold load, hydration, and system color settings. (DA-04)
- [ ] Prove that changing a named palette value reaches its intended CSS consumers in a representative shared component. Verify contrast and run the complete matrix before broad migration.

### [ ] R3 — Apply palette roles to every page and UI state

- [ ] Migrate the homepage, shared chrome, skip link, focus, menu, and footer. Use explicit readable header treatments anywhere difference blending falls outside the approved roles or contrast. (DA-01, DA-02)
- [ ] Migrate editorial detail pages, homepage and detail featured works, the three dedicated galleries, both viewer types, and the 404. Preserve the existing photos, responsive framing, navigation links, and viewer interactions. (DA-01, DA-02, DA-04)
- [ ] Inspect each route in both palettes at desktop and phone widths, and verify the full interaction matrix.

### [ ] R4 — Align hero artwork and public brand assets

- [ ] Carry approved art roles into the stepped wordmark, static forge illustration, WebGL material and lights, shader inputs, and Material Intelligence specimens. Verify live switching, moving-highlight legibility, and fallback parity. (DA-03)
- [ ] Derive generated share and install assets from the default palette. Align initial browser chrome and manifest colors and update theme color on a visitor’s switch where supported. (DA-04, DA-05)
- [ ] Fetch every generated image from its actual advertised URL. Verify its response, dimensions and size, check project title/image pairings, and inspect cropped or masked icons.

### [ ] R5 — Connect the switch and qualify a deploy preview

- [ ] Use the shared named switch in desktop navigation, the mobile menu, and each dedicated gallery header. Preserve route, anchor, focus, scroll position, and chosen palette across page transitions. (DA-02)
- [ ] Run the repository checks and full-site matrix on a deploy preview. Capture the eight public routes and 404 in both palettes, include Safari/WebKit mobile coverage, and record state and accessibility results.
- [ ] Approve the deploy preview with the palette system and switch ready to release together.

### Audit coverage

| Finding | Handled by |
|---|---|
| [DA-01](../audits/2026-12-20_PALETTE_AUDIT.md#da-01--page-surfaces-use-several-independent-palettes-medium) | R1 role map, R2 contract, R3 page migration |
| [DA-02](../audits/2026-12-20_PALETTE_AUDIT.md#da-02--navigation-and-viewers-have-separate-color-and-state-paths-medium) | R1 role map, R2 contract, R3 chrome and viewers, R5 switch |
| [DA-03](../audits/2026-12-20_PALETTE_AUDIT.md#da-03--hero-renderers-and-experiments-encode-their-own-colors-medium) | R1 art roles, R4 renderer migration |
| [DA-04](../audits/2026-12-20_PALETTE_AUDIT.md#da-04--browser-chrome-and-the-404-retain-the-near-black-treatment-medium) | R1 role map, R2 initial paint, R3 error page, R4 browser and manifest |
| [DA-05](../audits/2026-12-20_PALETTE_AUDIT.md#da-05--share-art-and-icons-have-a-parallel-palette-source-low) | R4 generation and asset size checks |

### [ ] R6 — Verify production and keep the matrix current

- [ ] After deployment, re-run the matrix against [djuppe.art](https://djuppe.art/). Confirm production colors and default/persisted behavior match the approved preview. Fetch the exact advertised share and install assets.
- [ ] Record the production revision and results. Resolve any regressions or roll back the palette release before closing the plan.
- [ ] Keep route coverage derived from the work registry so future projects enter both palettes’ verification matrix.

## Open questions

- **Q1. Which role assignments need refinement on the full-site preview?** Review the existing cream galleries with their photographs, the hero’s metal details, and transitions between homepage sections. The five reference pairs are the starting point. Record any approved adjustment during R1.
