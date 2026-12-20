# Djuppe site-wide palette rollout

Type: plan  
Status: complete-with-open-items (two deferred passes: text contrast on blue, featured-work sequence)  
Last verified: 2026-12-20 at `63adcc1`, in production\
Completed: 2026-12-20 at `b5dcba1`  
Source audit: [audits/2026-12-20_PALETTE_AUDIT.md](../audits/2026-12-20_PALETTE_AUDIT.md)

**Goal:** Give every Djuppe page and user-facing surface one cohesive color system. Blue & Limestone is the default and Slate & Chalk is the alternate. Both palettes are cool, and copper warmth carries through them as accents.

**Scope:** Palette roles, a shared implementation, every page and interaction state, the header, hero artwork, the palette switch, browser chrome, share images and install icons, and whole-site verification. Project photography, layouts and the original build plan stay as they are.

**Gate:** No build work starts until the operator has seen and approved the palette on every surface of the site (R1).

## Agreed decisions

| # | Date | Decision |
|---|---|---|
| A1 | 2026-12-20 | Blue & Limestone opens by default. One named palette switch changes it to Slate & Chalk and back. |
| A2 | 2026-12-20 | Both palettes must work across the entire site. Five colors serve as substantial surfaces, with enough range to tell the hero, gallery, project panels, Process and Contact apart. |
| A3 | 2026-12-20 | Replace the near-black surfaces. Keep the approved blue, slate and violet roles. *Refined by A7 for warm colors.* |
| A4 | 2026-12-20 | Every phase is verified against the full site, using the real layouts, imagery and project routes. |
| A5 | 2026-12-20 | The original `PLAN.md` is the record of the completed build. The palette rollout has its own plan, built to the `docs-reorg` standard: purpose-named folders, a label header on every document, progress kept only in the plan that owns it, and audits kept as recorded. The repository-wide docs-reorg run is separate work and not part of this rollout. |
| A6 | 2026-12-20 | Palette plans and drafts belong in `plans/`. Dated audit evidence belongs in `audits/`. *Refined by A19: drafts and mockups belong in `research/`.* |
| A7 | 2026-12-20 | **Warmth kept in both palettes.** No warm color is simply deleted. Each one is retuned to match the palette, so warmth reads as accents in an otherwise cool palette. The copper DJUPPE wordmark stays copper. Copper accent text is used only where it passes contrast, which in practice means the light surfaces. *Refined by A23: Blue and Lichen take a pale copper.* |
| A8 | 2026-12-20 | Phases may merge and deploy one at a time. A partly recolored production site during the rollout is acceptable. |
| A9 | 2026-12-20 | The same rules hold across the entire site. Where a case is unclear, the implementer asks the operator instead of choosing. |
| A10 | 2026-12-20 | Every surface and state is designed and mocked up before the build begins. The operator approves the full palette for the whole site before R2 starts. |
| A11 | 2026-12-20 | The header is its own phase (R4), with dedicated design and verification. |
| A12 | 2026-12-20 | Add a test that fails when a color literal appears outside the palette source. |
| A13 | 2026-12-20 | Text contrast fixes that depend on copy, notably muted or accent text on the blue surfaces, wait for a later text pass the operator coordinates. The featured-work sequence waits for the operator's pass on names and captions. *Accent text on Blue is settled by A23.* |
| A14 | 2026-12-20 | Share images and install icons come last (R7), led by the operator. |
| A15 | 2026-12-20 | The hero ribbon is not guaranteed to stay. It is slow to appear, and its future is open question Q1. No phase recolors it before Q1 is answered. *Resolved by A16.* |
| A16 | 2026-12-20 | **The ribbon stays, with a still-first load (Q1, option A).** A still image of the ribbon's first frame shows at first paint, and the live ribbon fades in over it once it has actually drawn. |
| A17 | 2026-12-20 | **Reduced-motion and no-WebGL visitors see the same still (Q5).** The flat ribbon drawing is retired, so every visitor sees one ribbon shape. |
| A18 | 2026-12-20 | **Palette switch behavior (Q2).** The visitor's choice is remembered between visits, stored only in their browser as the palette name. Every first visit opens on Blue & Limestone, whatever the device's dark-mode setting. The switch is two small color swatches with the active one marked, and the full palette names as their accessible names. Switching fades the colors over about a third of a second, and is instant for reduced motion. |
| A19 | 2026-12-20 | **The palette drafts and the selected prototype are kept together in `research/palette/` (Q4).** They are what was explored before the palette was chosen, so they belong in `research/`, not `plans/`. |
| A20 | 2026-12-20 | **About and Capabilities (Q3).** Blue & Limestone: About is Slate with Limestone text, and Capabilities is Limestone with Slate text. Slate & Chalk: About is Slate with Chalk text, and Capabilities is Chalk with Slate text. |
| A21 | 2026-12-20 | **Photo viewers and Material Intelligence follow their own palette's panel color:** Slate in Blue & Limestone, Blue in Slate & Chalk. |
| A22 | 2026-12-20 | **404 and phone menu.** The 404 takes the hero colors. The phone menu takes the gallery colors, Limestone or Chalk. |
| A23 | 2026-12-20 | **Pale copper on Blue and Lichen.** `#F8E2CC` on Blue and `#F5D6BA` on Lichen. The copper values on the other surfaces are approved as listed. |
| A24 | 2026-12-20 | **The ribbon keeps its current colors** (amber, ember, violet and blue) in both palettes. |
| A25 | 2026-12-20 | **The palette is approved for the whole site, in both palettes,** as recorded in [Approved role map](#approved-role-map). |
| A26 | 2026-12-20 | **The header takes each section's color (option A).** It is see-through at the top of a page and solid once scrolled, in the pair of the surface beneath it. Chosen over one panel-colored bar and one light bar. |
| A27 | 2026-12-20 | **The hero ribbon fades out just above the bottom labels,** so it cannot slide behind them on phones, short windows or while scrolling. Approved from a browser mockup of the current build and the fade. |
| A28 | 2026-12-20 | **The browser toolbar takes the panel color:** Slate in Blue & Limestone, Blue in Slate & Chalk, on every page. The manifest, which cannot switch, uses Slate. Chosen over the hero color and a color that follows each section. |
| A29 | 2026-12-20 | **Share images and icons take the hero's Blue with Limestone text, in both palettes.** Chosen over Slate and Limestone. The copper glow stays at full strength, with the lower label contrast accepted, over a version dimmed to reach 4.5:1. |

## Folder purposes

| Folder | Holds | Question it answers |
|---|---|---|
| `plans/` | Plans, open or closed: this rollout's sequence, checklist status and verification evidence | What is being built, and what was |
| `audits/` | Audit reports: scope, method, findings with evidence, as found | What was found wrong, and when |
| `research/` | Reference notes, studies and idea pools: the palette drafts and the selected prototype | What did we look at, and what might we use |

Each folder has a `README.md` index.

## Label header

Each document starts with its `Type`, `Status` and `Last verified` fields. The plan links to its source audit, and the audit links to this plan. Record phase progress and dated `Verified:` lines in this plan. Keep audit findings as observed, and record any later correction with a dated note and finding ID.

## Constraints found during planning

Checked against commit `93b4114` and the [deployed audit](../audits/2026-12-20_PALETTE_AUDIT.md).

1. **Static work routes.** The project pages and their share images are generated ahead of time from the work registry with `generateStaticParams()`. Keep public paths, metadata and static rendering. Restore a saved palette before first paint without making pages depend on the request. [Work route](../app/work/%5Bslug%5D/page.tsx#L18) · [Project share route](../app/work/%5Bslug%5D/opengraph-image.tsx#L17)
2. **Two header and two viewer paths.** The site header hides itself on the three gallery routes, which have their own headers. The site has two photo viewers. One palette state must reach all header variants, and native viewer behavior must survive. [Header](../components/Navigation.tsx#L22) · [Gallery viewer](../components/sections/ProjectGallery.tsx) · [Full-frame viewer](../components/ui/GalleryFrame.tsx)
3. **Colors are typed directly into 23 files**, about 390 values in all, and none of them reads from a shared palette. The largest is `app/globals.css` with about 220. The rest are in the hero wordmark, the share-image art, the static ribbon drawing, the featured-work and gallery styles, the brand tokens, the 3D scene's lights and materials, and the shader, which also writes colors as `vec3` numbers. See [Color inventory](#color-inventory).
4. **Several color renderers.** CSS, the SVG drawing, the WebGL scene and the generated images all need the approved values. Use one source of named sRGB colors and document each renderer's conversion. [Hero](../components/sections/Hero.tsx) · [3D scene lights](../components/three/ForgeScene.tsx#L122) · [Shader](../components/three/forgeShaders.ts#L60) · [Brand values](../app/_brand/tokens.ts)
5. **The ribbon reports ready before it has drawn.** `onCreated` fires when the WebGL canvas is created, before the scene has rendered a frame, and that flag fades out the flat drawing. On slow devices the hero sits empty in between. The still-first load (A16) needs a signal for the first drawn frame instead. [Ready flag](../components/three/ForgeScene.tsx#L141) · [Fallback fade](../components/sections/Hero.tsx#L75)
6. **The header blends against the page.** It uses difference blending, which turns its white text tan over blue and makes it unreadable over some light surfaces. [Header blending](../app/globals.css#L152)
7. **External asset limits.** Keep 1200 × 630 share cards, the roughly 600 KB size budget, icon dimensions and maskable safe areas. The deployed homepage card is already 594 KB. [Manifest](../app/manifest.ts) · [Share-card size history](../CHANGELOG.md#L40)
8. **Repository checks.** `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` are the gates. Today's tests cover project data only. [Package scripts](../package.json#L8)
9. **Contrast on blue is tight.** Full-strength Limestone on Blue measures 4.68:1 and Chalk on Blue 4.6:1, against a 4.5:1 minimum for normal text. Muted text and copper text on blue cannot pass, so warmth on blue surfaces has to come from artwork, not text (A7, A13). *Refined by A23: a pale copper passes at 4.55:1 and is approved for accents.*

### Palette reference

The [selected prototype](../research/palette/palette-preview.html) set these five pairs. R1 extends them to every surface and state of the site.

| Surface | Blue & Limestone background / text | Slate & Chalk background / text |
|---|---|---|
| Hero | Blue `#476A87` / Limestone `#F1E8D2` | Slate `#303D46` / Chalk `#E8E7DF` |
| Gallery | Limestone `#F1E8D2` / Slate `#303D46` | Chalk `#E8E7DF` / Slate `#303D46` |
| Project panels | Slate `#303D46` / Limestone `#F1E8D2` | Blue `#476A87` / Chalk `#E8E7DF` |
| Process | Putty `#C7C7B9` / Slate `#303D46` | Violet `#68506F` / Chalk `#E8E7DF` |
| Contact | Lichen `#56654F` / Limestone `#F1E8D2` | Mist `#CBD3D6` / Slate `#303D46` |

### Copper accent proposal

From the 2026-12-20 mockups. Each value is the most saturated copper that reaches 4.5:1 on its surface. Approved 2026-12-20 (A23).

| Surface | Copper accent | Contrast |
|---|---|---|
| Limestone `#F1E8D2`, Chalk `#E8E7DF` | `#9A4A26` | 5.09, 5.01 |
| Putty `#C7C7B9` | `#7A3315` | 5.32 |
| Mist `#CBD3D6` | `#8C3F1E` | 4.86 |
| Slate `#303D46` | `#E4A57A` | 5.29 |
| Violet `#68506F` | `#F5D6BA` | 5.13 |
| Blue `#476A87` | `#F8E2CC` (A23) | 4.55 |
| Lichen `#56654F` | `#F5D6BA` (A23) | 4.51 |

### Color inventory

Counts are hex plus `rgb()` literals at `93b4114`. R2 replaces them with palette roles, and the A12 test keeps them out afterwards.

| File | Literals | Owner phase |
|---|---|---|
| [`app/globals.css`](../app/globals.css) | 223 | R3, R4 (header) |
| [`components/sections/HeroWordmark.tsx`](../components/sections/HeroWordmark.tsx) | 33 | R5 |
| [`app/_brand/motif.tsx`](../app/_brand/motif.tsx), [`mark.tsx`](../app/_brand/mark.tsx), [`filament.ts`](../app/_brand/filament.ts), [`tokens.ts`](../app/_brand/tokens.ts) | 42 | R7 |
| [`app/opengraph-image.tsx`](../app/opengraph-image.tsx), [`app/work/[slug]/opengraph-image.tsx`](../app/work/%5Bslug%5D/opengraph-image.tsx) | 31 | R7 |
| [`ForgeScene.tsx`](../components/three/ForgeScene.tsx), [`forgeShaders.ts`](../components/three/forgeShaders.ts), [`ForgeAtmosphere.tsx`](../components/three/ForgeAtmosphere.tsx) | 15 | R5 |
| [`components/sections/FeaturedWork.module.css`](../components/sections/FeaturedWork.module.css) | 13 | R3 |
| [`components/ui/GalleryFrame.module.css`](../components/ui/GalleryFrame.module.css), [`components/sections/ProjectGallery.module.css`](../components/sections/ProjectGallery.module.css) | 12 | R3 |
| [`components/sections/ProcessSection.tsx`](../components/sections/ProcessSection.tsx), [`SelectedWorks.module.css`](../components/sections/SelectedWorks.module.css), [`SteelAndStone.module.css`](../components/sections/SteelAndStone.module.css), [`WorkshopAndFabrication.module.css`](../components/sections/WorkshopAndFabrication.module.css), [`Flowers.module.css`](../components/sections/Flowers.module.css), [`app/work/[slug]/page.module.css`](../app/work/%5Bslug%5D/page.module.css) | 8 | R3 |
| [`app/layout.tsx`](../app/layout.tsx), [`app/manifest.ts`](../app/manifest.ts) | 3 | R6 |

## File mapping

| File | Type | Action |
|---|---|---|
| [`PLAN.md`](SITE_BUILD.md) | Historical build plan | Stays at the root for now, with its original contents and links. Under the docs-reorg standard it belongs in `plans/`; the separate docs-reorg run moves it. |
| `plans/PALETTE_ROLLOUT.md` | Closed plan | Records palette progress and verification. |
| [`research/palette/palette-preview.html`](../research/palette/palette-preview.html) | Research | The selected palette prototype, replacing the plan's former local-only link. |
| [`research/palette/djuppe-palettes.html`](../research/palette/djuppe-palettes.html), [`djuppe-palette-comparison.html`](../research/palette/djuppe-palette-comparison.html) | Research | Earlier palette drafts the selection came from. |
| [`audits/2026-12-20_PALETTE_AUDIT.md`](../audits/2026-12-20_PALETTE_AUDIT.md) | Completed audit | Preserves the baseline findings from deployed behavior and code. |
| [`research/palette/role-map-proposal.md`](../research/palette/role-map-proposal.md) | Research | The R1 proposal and the operator's answers. The approved map is copied into this plan. |
| [`research/palette/captures/`](../research/palette/captures/) | Research | The approved roles on every route, for R3 to match. |

## Approved role map

Approved 2026-12-20 (A25) from the preview tool's test browser, applied to a production build of `f5d5480`. [Captures of the approved roles](../research/palette/captures/) show Blue & Limestone on the left and Slate & Chalk on the right. Since R2 the colors and roles live in [`palette.ts`](../app/_palette/palette.ts), and [`map.mjs`](../scripts/palette-preview/map.mjs) previews the surfaces not yet converted.

> **Correction 2026-12-20 ([documentation audit](../audits/2026-12-20_DOCS_AUDIT.md) DA-14):** Every surface has been converted, and `map.mjs` holds only the palette names and labels. The original text above is kept as recorded.

### Pairs

| Pair | Blue & Limestone background / text / copper | Slate & Chalk background / text / copper |
|---|---|---|
| Hero | Blue / Limestone / `#F8E2CC` | Slate / Chalk / `#E4A57A` |
| Gallery | Limestone / Slate / `#9A4A26` | Chalk / Slate / `#9A4A26` |
| Panel | Slate / Limestone / `#E4A57A` | Blue / Chalk / `#F8E2CC` |
| Process | Putty / Slate / `#7A3315` | Violet / Chalk / `#F5D6BA` |
| Contact | Lichen / Limestone / `#F5D6BA` | Mist / Slate / `#8C3F1E` |

"Accent" below means the surface's copper.

### Surfaces

The same pair applies in both palettes unless two are listed.

| Surface | Pair |
|---|---|
| Hero | Hero |
| Selected work: wide block | Gallery |
| Selected work: landscape and portrait blocks | Panel |
| Works archive and register | Gallery |
| Archive text panels (Quinta Mira Rio) | Panel |
| Material Intelligence | Panel |
| Process | Process |
| About | Slate in both (A20) |
| Capabilities | Limestone / Chalk (A20) |
| Contact and homepage footer | Contact |
| Mobile menu | Gallery |
| Editorial project pages | Gallery |
| Next project and project footers | Panel |
| Featured detail pages | Panel |
| Gallery pages | Gallery |
| Gallery headers, footers and slate blocks | Panel |
| Both photo viewers | Panel |
| Full-frame viewer backdrop | Panel background, darkened by a fifth |
| 404 | Hero |
| Photo surrounds | Surface background with 8% of its text color |
| Placeholder art (no published work needs it today) | Surface background with a soft copper light |
| Skip link | Gallery |
| Header | The pair of the surface underneath (A26); the gallery pair while the phone menu is open. |

### States

| State | Role |
|---|---|
| Body text and links | Text color |
| Secondary text | Text mixed toward the background, at 4.6:1 or better. On Blue it equals the text color. |
| Section labels | Accent |
| Separators | 24% of the text color |
| Control borders (contact link, hero arrow, viewer buttons) | 45% of the text color |
| Focus ring | Accent |
| Hover: register row | 8% text-color fill, plus the existing slide |
| Hover: capability, gallery caption, viewer button | Accent |
| Hover and focus: contact link, hero arrow | Inverted pair |
| Current page in the mobile menu | Accent |
| Active material stage | Text color, accent number and rule, plus the existing shift |
| Active process step | Text color; inactive steps use secondary text |
| Text selection | Inverted pair |
| Scrollbar | Panel color on the gallery background |

### Warm colors (A7)

| Today | Becomes |
|---|---|
| Ember focus ring `#d75b2a` | Accent |
| Line under the header, ember to temper blue | `#E4A57A` into Blue (Blue & Limestone) or Violet (Slate & Chalk) |
| Peach labels on dark panels `#ffb48e` | Accent |
| Rust labels and gallery accent `#8c472d`, `#924425`, `#6d4327` | Accent (`#9A4A26` on the light surfaces) |
| Capability hover and active stage `#e4b18a` | Accent |
| Process curve `#a4452a` | Accent |
| Material Intelligence stage light | Kept, laid over the panel color |
| Contact glow | `#E4A57A`, soft |
| Hero warm light and heat line | `#E4A57A` glow; copper to Limestone to Blue or Violet line |
| Landscape project block corner light | `#E4A57A`, soft |
| Copper wordmark | Kept (A7) |
| Ribbon heat colors (amber, ember, violet, blue) | Kept (A24) |

### Exceptions and later approvals

| Item | Handled by |
|---|---|
| Header treatment and palette switch. The preview only matched the header text to the surface under it. | R4 |
| Still-first ribbon, including reduced motion and no-WebGL. The preview simulated it. | R5 |
| Hero copy over the ribbon, and muted text on Blue | Text pass (A13) |
| The run of consecutive Slate panels in Blue & Limestone | Featured-work sequence (A13) |
| Text over photographs, judged by eye. The contrast check skips it. | R3 matrix |

Today's site also overlaps a small label with the heading under it on the Quinta Mira Rio panel and the 404. It is not a color issue and is not part of this rollout.

## Phases

Each implementation phase has one commit and PR, and four gates. **Writes:** review the phase diff against its scope. **References:** check source links, palette consumers, routes and assets the phase touches. **Tests:** run the repository checks and the matrix below. **Docs:** record commands, URLs, viewport results, screenshots or assertions, and any deviation as dated `Verified:` lines. Update `Last verified` and the changelog when each phase lands.

### Full-site verification matrix

Run it on the exact build under review. Until the switch exists, use the R1 preview tool to apply each palette. Compare both palettes at 1440 px and 390 px. During the migration, record any surfaces not yet converted and keep their tasks open.

| Coverage | Checks |
|---|---|
| All routes | Reconcile the build's sitemap with the work registry. Capture `/`, `/work/observation-tower`, `/work/quinta-mira-rio`, `/work/white-folded-sculpture`, `/work/illuminated-lattice`, `/work/stone-displays`, `/work/workshop-and-fabrication`, `/work/flowers` and an invalid work slug. Check 320 px on the homepage and every project template. Include newly published routes from the registry. |
| Homepage | Review all seven sections and the color changes between them. Check the expanded and condensed header, mobile menu, Selected Work and the works register, Material Intelligence stage changes, Process, About, Capabilities and Contact. Check the hero's still-first load, including on a throttled phone profile, plus reduced motion and the no-WebGL fallback. |
| Project states | Check image surrounds, captions, route headers, section anchors, next-project and register links, and footers. Open both viewer types, test keyboard focus and Escape, step each multi-image gallery, and check direct image links with JavaScript disabled. |
| Contrast and interaction | Check text against the actual surfaces behind it, including over images and gradients. Use 4.5:1 for ordinary text, 3:1 for qualifying large text, and 3:1 for required control and focus indicators. Cover hover, active, selected and keyboard focus. Use visible labels or state cues alongside color. Record failures that depend on copy for the A13 text pass instead of rewording text. [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [WCAG non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) |
| Browser and generated assets | Check fresh load, reload, direct routes, back and forward, the saved preference, system color settings, metadata and canonical URLs, manifest, robots, icons and the advertised share images. Check small share previews. Repeat mobile switching and template rendering in Safari/WebKit before release. |

### [x] R0 — Adopt the palette rollout plan

- [x] Confirm the scope, the R1 approval gate and decisions A1–A20.
  - Verified: 2026-12-20. Operator approved the plan with decisions A1–A20 and open questions Q1–Q5 answered.
- [x] Approve the phase order and use this plan as the only progress record.
  - Verified: 2026-12-20. Operator approved phases R0–R8 and asked for PR #29 to be merged.
- **Done when:** the operator has approved this plan and PR #29 is merged.

### [x] R1 — Design and approve the palette for every surface

- [x] Establish the deployed baseline.
  - Verified: 2026-12-20. Eight public routes and the branded 404 at desktop and phone widths, both dialog types, direct no-JavaScript image links, both homepage motion paths, share images and icons. Local tests passed 5/5 and typecheck exited 0. [Source audit](../audits/2026-12-20_PALETTE_AUDIT.md#system-state-observed-at-baseline)
- [x] Choose between a flat five-color palette and keeping warmth.
  - Verified: 2026-12-20. Operator compared flat and warmth-kept versions of both palettes on the live site in a test browser, then chose warmth kept for both (A7).
- [x] Build a repeatable preview tool under `scripts/`, outside the documentation folders. It applies either palette to the real pages without changing the components, covers every route and state in the matrix, and captures both palettes at 1440 px and 390 px. The 2026-12-20 mockup script is the starting point, but it covered only the main page surfaces, so it needs extending.
  - Verified: 2026-12-20. [`scripts/palette-preview/`](../scripts/palette-preview/README.md) run against a production build of `f5d5480`: 258 captures in both palettes at 1440, 390 and 320 px, over every sitemap route and an invalid slug, with no capture problems and no contrast findings (a control page with failing text was flagged). Viewers open, step the whole set and close on Escape, and direct image links load with JavaScript off. Lint, typecheck, tests (5/5) and build passed. Limits: the header is a placeholder until R4, the reduced-motion and no-WebGL still is simulated until R5, the throttled first load is checked in the test window only, and the contrast check skips the header and text over photographs.
- [x] Assign a palette role in both palettes to every surface and state: the seven homepage sections, the three project templates, the gallery and project-panel blocks, both viewers and their backdrops, the mobile menu, the 404, photo surrounds, placeholder art for works without photos, section labels, links, focus rings, hover, active and selected states, and separators. About and Capabilities are assigned (A20). Bring each unclear case to the operator (A9). (DA-01, DA-02, DA-04)
  - Verified: 2026-12-20. Every surface and state has a role in the [approved role map](#approved-role-map). The operator settled the unclear cases one at a time in the test browser (A21–A22), and approved the whole map (A25).
- [x] Map every current warm color to a palette-matched accent role. Cover the focus ring, the line under the header, the peach labels on dark panels, the Process curve, the Material Intelligence stage light, the Contact glow and the gallery accents. Approve the copper values per surface. (A7, DA-03)
  - Verified: 2026-12-20. Warm colors are mapped in the [approved role map](#approved-role-map). The operator approved the copper values, with pale copper on Blue and Lichen (A23), and then the whole map (A25).
- [x] Mock up the hero options for Q1 and record the operator's choice.
  - Verified: 2026-12-20. Operator compared today's load, a still-first load and no ribbon in the test browser, including a simulated slow phone, and chose the still-first load (A16).
- [x] Decide what reduced-motion and no-WebGL visitors see.
  - Verified: 2026-12-20. Operator chose the same still for both, retiring the flat drawing (A17).
- [x] Approve the ribbon's palette treatment in both palettes.
  - Verified: 2026-12-20. Operator viewed the ribbon on both hero colors in the test browser and kept its current colors (A24).
- [x] The operator approves the full palette for the whole site from the preview captures. Record the approved role map and any exceptions in this plan.
  - Verified: 2026-12-20. Operator: "yes, approved for both palettes", after review in the test browser. Role map and exceptions recorded above, with 22 side-by-side images in [`research/palette/captures/`](../research/palette/captures/). The final `render.mjs` run made 258 captures with no capture problems and no contrast findings.
- **Done when:** every surface and state in the matrix has an approved role in both palettes and the approval is recorded with its captures.

### [x] R2 — Establish the shared palette contract

- [x] Define the shared sRGB colors and the semantic surface and text pairs from the R1 role map, with roles for muted text, links, the copper accent, focus, active and selected controls, separators and dialog backdrops. Both palettes define the same roles. (DA-01, DA-02)
  - Verified: 2026-12-20. [`app/_palette/palette.ts`](../app/_palette/palette.ts) names 14 colors and gives both palettes the same surfaces (the five pairs and About) and the same roles. Its 40 pair values, including computed muted text, match the approved preview values exactly. On Blue in Blue & Limestone, muted text is `#efe7d1`, a hair off the text color, as in the approved captures. The preview tool now reads this file, replacing its own copy of the colors.
- [x] Render Blue & Limestone as the static default in the initial document.
  - Verified: 2026-12-20. The server HTML of a production build carries `data-palette="blue-limestone"` with both palettes' properties in the head.
- [x] Add the A12 test: fail on any color literal outside the palette source, with an explicit, commented allowlist for exceptions such as photo-dependent overlays.
  - Verified: 2026-12-20. [`tests/colorLiterals.test.ts`](../tests/colorLiterals.test.ts) runs in `npm test`, and a stray `#ff0000` in a component failed it. [`tests/colorAllowlist.ts`](../tests/colorAllowlist.ts) holds the commented permanent exceptions (mask alphas, survey datum over photographs, shader arithmetic) and an exact count per file still waiting on R3–R7, including six shader colors in `useForgeEnvironment.ts` (R5) that the color inventory missed.
- [x] Prove the contract on one representative shared component: changing a named palette value reaches its CSS consumers, and contrast tests pass for every approved pair.
  - Verified: 2026-12-20. The project-page footer takes the Panel pair. On a production build at 1440, 390 and 320 px, over four project routes, both palettes gave the expected colors (muted text 4.61:1 and 4.60:1), with no overflow or console errors. `npm run lint`, `npm run typecheck`, `npm test` (40/40) and `npm run build` passed. The full preview matrix made 258 captures with no capture problems and no contrast findings. Safari/WebKit was not checked. Still unconverted: the homepage footer keeps today's grey until R3 gives the contact section its surface.
- **Done when:** both palettes define every required role, the A12 test runs in `npm test`, and the representative component passes the matrix.

### [x] R3 — Recolor every page and component

- [x] Migrate the homepage sections, skip link, focus styles, mobile menu and footer to palette roles. The header is out of scope here (R4).
  - Verified: 2026-12-20. Each section, the menu and the skip link take their surface from `data-surface`; the footer follows its section. On a production build with no preview overrides, computed colors were compared element by element with the approved preview applied to `35ab00c`, at 1440, 390 and 320 px in both palettes, including hover, focus and menu states. The remaining differences are the intended ones listed below. `npm run lint`, `npm run typecheck`, `npm test` (40/40) and `npm run build` passed.
- [x] Migrate the editorial project pages, featured work on the homepage and detail routes, the three galleries, both viewers and the 404. Keep the photos, framing, links and viewer behavior as they are. (DA-01, DA-02, DA-04)
  - Verified: 2026-12-20. Same comparison over all eight public routes and an invalid slug. Every element's position and size matched the build before the change (no difference over 1 px at any of the three widths, and no horizontal overflow). Both viewers open and close on Escape, the gallery viewer steps its whole set, and direct image links load with JavaScript off. Colors after client-side navigation, back, forward and reload matched a fresh load, with no console errors.
- [x] Inspect every route in both palettes at desktop and phone widths and run the interaction matrix.
  - Verified: 2026-12-20. [`render.mjs`](../scripts/palette-preview/README.md) against the local production build: 258 captures, no contrast findings, no capture problems. Page captures were reviewed in both palettes at 1440 px and in combined sheets at 390 px, with a sample of states. The tool still draws a placeholder header, colors the Material Intelligence specimen (R5) and simulates the hero still (R5), so the real header and reduced-motion hero were also captured without it. Not checked: Safari/WebKit, and the manifest, icons and share images, which this phase does not change.
- Differences from the approved captures (2026-12-20):
  - The Material Intelligence ring and axes keep their neutral tones until R5. The stage light is laid over the panel color as approved.
  - The hero keeps its grain and scanlines, which the preview had dropped. The vignette and scanlines now use the hero color.
  - The stand-in for a missing photograph is the surface with a soft copper light, as the role map says. The seven drawn studies and the portrait study are removed; no published work showed them.
  - The specimen label takes secondary text, so it reads on Blue.
  - The skip link and Next object draw their focus ring inside. The header's ring follows the header text until R4.
  - The full-frame viewer's Close button takes the accent on hover, and the hero arrow inverts on keyboard focus as well as hover.
- Open for R4: on the real build the difference-blended header is faint over the Blue hero and the Lichen contact section (about 2:1).
- Verified: 2026-12-20. The operator approved four new exceptions in [`colorAllowlist.ts`](../tests/colorAllowlist.ts) for items drawn over photographs: the corner badge's text and border, the portrait's corner frame and its label. The badge takes palette roles on the stand-in for a missing photograph.
- **Done when:** every route matches the approved R1 captures, layout and image framing match the baseline, and the A12 allowlist contains only approved exceptions.

### [x] R4 — Design and build the header treatment

- [x] Replace difference blending with an explicit, readable treatment. Cover the expanded and condensed states, every homepage section the header passes over, the gallery routes' own headers, the mobile menu toggle, and the hero with both the still and the live ribbon behind it. Mock up the treatment for operator approval before building it. (DA-02)
  - Verified: 2026-12-20. The operator approved the section-colored header (A26), then the lowered ribbon and soft fade. The homepage centers the existing DJUPPE letter shapes over the ribbon, uses the selected shallow copper layers and the lighter vanilla face, and removes the three introduction lines. The header fills when the page begins to scroll and changes its foreground and background together. The final local build passed 54 Chromium route renders across both palettes and three widths, plus four hero fallback checks for reduced motion, disabled WebGL, JavaScript off and forced colors. Lint, typecheck, all 40 tests and the production build passed.
- [x] Mock up the palette switch in the header and the mobile menu (A18) for operator approval, alongside the header treatment.
  - Verified: 2026-12-20. The operator approved the interactive swatch mock after reviewing the desktop header, phone menu and gallery header. Chromium verified that both swatches apply the corresponding palette and mark it active in the desktop header, open phone menu, and desktop and phone gallery headers. The mock lives in [`switch.mjs`](../scripts/palette-preview/switch.mjs), and R6 builds the public switch.
- [x] Check text and focus contrast for the header over every surface, in both palettes and while scrolling.
  - Verified in Chromium: 2026-12-20. Across 32 checks at 1440, 1024, 390 and 320 px in both palettes, the moving ribbon left the header pixels unchanged at the top and at three partial scroll positions. The lowest text and focus contrast at the top was 4.57:1 and 4.44:1 in Blue & Limestone, and 7.32:1 and 4.31:1 in Slate & Chalk. All 96 settled scrolled contrast checks passed, and the lowest text contrast during a live surface change was 4.68:1.
  - Verified in Safari: 2026-12-20. The wordmark was centered, the live ribbon rendered with the mask, and the header filled after scrolling at both 1440 and 390 px in both palettes. Tested with the Safari installed on the Mac through WebDriver.
- **Handoff, 2026-12-20.** R4 is complete and verified locally on `feat/palette-r4-header`. Merge pending. R6 builds the switch. Process and About retain their existing anchor offsets.
  - Working rules: show a visual change before making it, take wording literally, change nothing unasked, ask one decision at a time, and treat the two palettes as separate.
- **Done when:** the operator has approved the header on every surface and the header checks in the matrix pass in both palettes.

### [x] R5 — Hero artwork

- [x] Carry the approved roles into the stepped wordmark, keeping its copper (A7), and into the Material Intelligence specimens and stage light.
  - Verified: 2026-12-20. The wordmark takes its copper from `palette.ts`. On a production build, the Material Intelligence stage light changed across all eight stages and the heating ring showed the approved copper and accent colors in both palettes. The A12 test passes.
- [x] Apply the approved ribbon colors from R1 to the shader and the 3D scene's lights and materials. (DA-03)
  - Verified: 2026-12-20. The shader and the scene's lights and materials read `forgeColors` in `palette.ts`, and their entries are gone from the A12 allowlist. The ribbon keeps its colors in both palettes (A24).
- [x] Build the still-first load (A16). Generate the still from the final ribbon for each palette and for the desktop and phone framings, and keep it small enough to load ahead of the 3D scene. Show it at first paint, and fade to the live ribbon only after the first drawn frame, replacing the early ready flag (constraint 5). Show the same still, with no live ribbon, for reduced motion and no-WebGL (A17).
  - Verified: 2026-12-20. One transparent still per framing (desktop 50 KB, phone 29 KB) serves both palettes, with the palette's hero color behind it, plus a small embedded preview. On a simulated slow phone the ribbon was on screen at first paint (0.9 s) and the live scene took over at about 5 s with no empty hero or visible jump. Still and first live frame differed by about 1 of 255 levels or less on average. Reduced motion, no WebGL, a lost WebGL context and disabled JavaScript all kept the still.
- [x] Retire the flat drawing: remove `ForgeFallback` and its styles, and drop its colors from the inventory and the A12 allowlist.
  - Verified: 2026-12-20. `ForgeFallback` and its styles are removed, with no references left in the app, components or preview scripts.
- [x] Check that switching palettes swaps the still and the live ribbon together, with no flash of the other palette.
  - Verified: 2026-12-20. At 1440, 390 and 320 px, with WebGL, without it and under reduced motion, switching palettes changed the hero color and left the still or live ribbon as it was. There is one set of artwork for both palettes.
- [x] Check legibility of the hero copy over the artwork in both palettes, including moving highlights if the ribbon stays.
  - Verified: 2026-12-20. Before A27, the grey labels fell to about 2:1 in Slate & Chalk where the ribbon slid behind them. With the fade, live and reduced-motion views at seven sizes, at the top and scrolled, read the same as with no ribbon: 5th-percentile contrast 4.23:1 or better in Blue & Limestone and 3.98:1 or better in Slate & Chalk. The grey labels pass on their flat colors (4.57:1). The film grain takes some pixels below 4.5:1, and was left as it is.
- **Done when:** the hero matches its approved mockup in both palettes with WebGL on, WebGL off and reduced motion, and a throttled phone profile shows the still from first paint with no empty hero and no visible jump at the hand-off.
- Checks on this build (2026-12-20): `npm run lint`, `npm run typecheck`, `npm test` (40/40) and `npm run build` passed, and `render.mjs` made 262 captures with no contrast findings and no capture problems. Not checked: Safari/WebKit.

### [x] R6 — Palette switch, saved choice and browser chrome

- [x] Restore a valid saved choice before first paint (A18). A missing, invalid or unreadable choice opens Blue & Limestone, and the device's dark-mode setting does not change the first palette. Keep the project routes static, and check cold load, hydration and system color settings. (DA-04)
  - Verified: 2026-12-20. A short inline script ([`choice.ts`](../app/_palette/choice.ts)) reads `djuppe-palette` from local storage before anything paints. On a production build with the JavaScript bundles blocked, a saved Slate & Chalk was already applied on every static route, and an invalid value left Blue & Limestone. Missing, inherited-name and unreadable values are covered in [`paletteChoice.test.ts`](../tests/paletteChoice.test.ts). Light and dark system settings both opened Blue & Limestone, project routes still prerender, and there were no hydration errors. The 404 arrives from Next as an empty error shell, so it paints nothing until React draws it, then takes the saved choice.
- [x] Put the shared swatch switch (A18) in the site header, the mobile menu and each gallery header. Mark the active swatch visibly and expose it to assistive technology, with the full palette names as accessible names. Fade the change over about a third of a second, and switch instantly under reduced motion, including the hero's still and live ribbon. Keep the route, anchor, focus, scroll position and chosen palette when switching and between pages. (DA-02)
  - Verified: 2026-12-20. [`PaletteSwitch`](../components/ui/PaletteSwitch.tsx) passed 2026 checks in headless Chrome against `next start` on port 3157: nine routes including an invalid slug, at 1440, 1024, 901, 768, 661, 660, 390 and 320 px, with keyboard both ways, touch both ways at the touch widths, focus, scroll and address unchanged, reload, client navigation, back, forward, the 404's return link and blocked storage. One switch is visible in each state and none overlaps another control. The change is a 330 ms cross-fade of the whole page, with none under reduced motion. Without JavaScript the swatches are hidden.
- [x] Set the initial browser chrome and manifest colors from the palette source, and update the theme color when a visitor switches, where browsers support it. (DA-04)
  - Verified: 2026-12-20. The viewport tag and manifest take the panel color from `palette.ts` (A28), and their A12 allowlist entries are gone. The `theme-color` tag followed every switch, reload and navigation checked above. A saved Slate & Chalk page carries two identical tags after React loads. Not seen on a real phone toolbar.
- **Done when:** keyboard and touch can switch both ways on every public template, the 404 returns to the site with the choice intact, and reloads, direct project links and back and forward keep the stored choice.
- Differences from the R4 mock (2026-12-20):
  - The fade is a view transition, so gradients and artwork fade with the flat colors. Browsers without view transitions switch instantly.
  - Gallery headers move the swatches beside the wordmark at 660 px and below, not 900 px, where they would have sat over the section links. There they are 40 px tall, to clear the last link's tap area.
  - [`switch.mjs`](../scripts/palette-preview/switch.mjs) now adds nothing where the site has its own swatches.
- Checks on this build (2026-12-20): `npm run lint`, `npm run typecheck`, `npm test` (45/45) and `npm run build` passed, and `render.mjs` made 262 captures with no contrast findings and no capture problems.
- WebKit (2026-12-20): the same 2026 switch checks in Playwright's WebKit 27.2 passed 2016. The other 10 report that `/work/observation-tower` is wider than the screen at 768 px and below, from a photo frame that is clipped and cannot be scrolled to. djuppe.art, which predates R6, measures the same. Not checked in Safari itself: WebDriver did not create a session.

### [x] R7 — Share images and install icons (last, operator-led)

- [x] Derive the share images and install icons from the default palette, including the motif, mark and filament art. (DA-05)
  - Verified: 2026-12-20. [`tokens.ts`](../app/_brand/tokens.ts) reads the default palette's hero pair, and the mark, motifs, filament and both share routes take their colors from it (A29). Layouts and wording are unchanged. The share cards no longer carry film grain, which took them to about 750 KB on the new colors; the icons keep it. The last R7 entries are gone from the A12 allowlist, so only the permanent exceptions remain.
- [x] Fetch every generated image from its advertised URL. Check its response, its dimensions and its size against the roughly 600 KB budget, check project title and image pairings, and inspect cropped and maskable icons.
  - Verified: 2026-12-20. On a local production build, the eight share cards (the homepage and seven projects) and five icons answered 200 as `image/png` at their declared sizes. The largest card is 468 KB, down from 594 KB. Each route's `og:image` and `twitter:image` point to its own card, the invalid slug answers 404 with the homepage card, and the manifest and robots answer. Maskable icons keep the mark inside the 80% safe circle, and card titles read at 300 px wide.
  - Contrast (2026-12-20): behind the small labels, leaving out the 1 px grid lines, the weakest 5th-percentile contrast across the eight cards is 3.5:1, where the glow lightens the Blue (accepted, A29).
  - Checks (2026-12-20): `npm run lint`, `npm run typecheck`, `npm test` (45/45) and `npm run build` passed. The page captures were not re-run, as no page style changed. Not checked: previews in real chat apps and installs on a real phone.
- Verified: 2026-12-20. The operator approved the full set, eight share cards and the icons, from the images fetched off the local production build.
- **Done when:** every share image and icon passes those checks and the operator has approved them.

### [x] R8 — Verify production and keep the matrix current

- [x] After release, re-run the matrix against [djuppe.art](https://djuppe.art/). Confirm production colors and the default and saved-choice behavior match the approved captures.
  - Verified: 2026-12-20. Production served `63adcc1` (deployed 16:03 UTC). [`render.mjs`](../scripts/palette-preview/README.md) made 262 captures over the eight public routes and an invalid slug, with no contrast findings and no capture problems, including both viewers, gallery stepping, reduced motion, no WebGL and direct image links without JavaScript. Page captures at 1440 and 390 px and the captured phone menu, viewer and reduced-motion states were compared by eye with the [approved captures](../research/palette/captures/): surface colors and page heights match. The visible differences are the hero (R4, R5), the swatches and the recentred gallery links (R6).
  - Verified: 2026-12-20. [`verify.mjs`](../scripts/palette-preview/verify.mjs) checks each surface and the header against the role map, the default with light and dark system settings, invalid and blocked storage, restoring before React loads, switching by mouse, touch and keyboard, reload, client navigation, back, forward and the 404's return link. All 1106 checks passed in Chrome 159 and in Playwright's WebKit 27.2 (in Chrome, the color checks were re-run after two faults in the script were fixed). The eight share cards (largest 468 KB), five icons, canonical URLs, manifest and robots passed 80 checks, and the cards were reviewed at 300 px.
  - Verified: 2026-12-20. On a simulated slow phone in Chrome, first paint came at 1.3 s, the ribbon was in the first screenshot and the live ribbon took over at about 5 s with no visible jump, in both palettes.
- [x] Record the production revision and results. Resolve any regressions before closing the plan.
  - Verified: 2026-12-20. Results above, against `63adcc1`. No palette regressions found, and no site code changed.
- [x] Keep route coverage derived from the work registry so future projects enter both palettes' matrix.
  - Verified: 2026-12-20. `render.mjs` and `verify.mjs` take their routes from one function in [`shared.mjs`](../scripts/palette-preview/shared.mjs): the sitemap, which the site builds from the registry, checked against the registry's slugs. `verify.mjs` fails on a surface the role map does not cover.
- **Done when:** results are recorded against the production revision with no open regressions.
- Not checked: Safari itself (WebDriver did not create a session, as in R6), a real phone (toolbar color, install, sideways panning) and share previews in real chat apps.
- Not a palette regression: in WebKit, `/work/observation-tower` is 54 px wider than a 390 px screen and 10 px wider at 768 px. R6 measured the same on the site before the switch. `overflow-x: hidden` should keep visitors from scrolling to it.

### Deferred passes

These sit outside the phase sequence and wait on the operator (A13). Both were still waiting when the plan closed on 2026-12-20.

| Pass | Waits for | Covers |
|---|---|---|
| Text contrast on blue | Operator's text pass | Muted and accent text on Blue in both palettes, and hero copy over the artwork |
| Featured-work sequence | Operator's pass on names and captions | The run of consecutive Slate panels in Blue & Limestone |

### Audit coverage

| Finding | Handled by |
|---|---|
| [DA-01](../audits/2026-12-20_PALETTE_AUDIT.md#da-01--page-surfaces-use-several-independent-palettes-medium) | R1 role map, R2 contract, R3 migration |
| [DA-02](../audits/2026-12-20_PALETTE_AUDIT.md#da-02--navigation-and-viewers-have-separate-color-and-state-paths-medium) | R1 role map, R2 contract, R3 viewers, R4 header, R6 switch |
| [DA-03](../audits/2026-12-20_PALETTE_AUDIT.md#da-03--hero-renderers-and-experiments-encode-their-own-colors-medium) | R1 warm-color map and Q1, R5 hero artwork |
| [DA-04](../audits/2026-12-20_PALETTE_AUDIT.md#da-04--browser-chrome-and-the-404-retain-the-near-black-treatment-medium) | R1 role map, R2 default, R3 error page, R6 browser chrome |
| [DA-05](../audits/2026-12-20_PALETTE_AUDIT.md#da-05--share-art-and-icons-have-a-parallel-palette-source-low) | R7 share images and icons |

## Open questions

- **Q1. Does the hero ribbon stay, and in what form?** *Answered 2026-12-20: it stays, with a still-first load (A16).* On a desktop connection the ribbon appeared about 1.5 to 2.5 seconds after the page opened. On a simulated slow phone, today's site showed the flat drawing for 2.5 to 5 seconds before swapping to the differently shaped live ribbon. The still-first mockup showed the ribbon from the first frame with no visible hand-off.
- **Q2. How does the saved palette behave?** *Answered 2026-12-20 (A18):* the choice is remembered between visits, every first visit opens on Blue & Limestone, the switch is two color swatches, and the change fades briefly except under reduced motion.
- **Q3. Which roles do About and Capabilities take?** *Answered 2026-12-20 (A20):* chosen in the test browser from three options. Blue & Limestone takes About in Slate and Capabilities in Limestone. Slate & Chalk takes About in Slate and Capabilities in Chalk.
- **Q4. What happens to the earlier drafts?** *Answered 2026-12-20 (A19):* the two drafts and the selected prototype are committed together in `research/palette/`.
- **Q5. What do reduced-motion and no-WebGL visitors see?** *Answered 2026-12-20: the same still as the first-paint image (A17).* The differently shaped flat drawing is retired.
