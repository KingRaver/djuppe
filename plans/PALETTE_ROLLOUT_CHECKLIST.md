# Djuppe site-wide palette rollout checklist

Type: plan  
Status: superseded-by plans/PALETTE_ROLLOUT.md  
Last verified: 2026-12-20 at `c7037b9`

> 2026-12-20: [The palette rollout plan](PALETTE_ROLLOUT.md) now owns progress. The original draft is preserved below.

Blue & Limestone is the first-visit palette. The same control switches between Blue & Limestone and Slate & Chalk across the entire site. Keep the existing editorial layouts, photographs, and fabrication details. Use the palette to give each section a recognizable role and carry that role from homepage to project page.

## Palette reference

These are the five surface pairs from the [selected preview](http://127.0.0.1:4137/palette-preview.html). Phase 1 applies this reference to the actual site, including the surfaces and rendered artwork the mockup did not cover.

| Surface | Blue & Limestone background / text | Slate & Chalk background / text |
| --- | --- | --- |
| Hero | Blue `#476A87` / Limestone `#F1E8D2` | Slate `#303D46` / Chalk `#E8E7DF` |
| Gallery | Limestone `#F1E8D2` / Slate `#303D46` | Chalk `#E8E7DF` / Slate `#303D46` |
| Project panels | Slate `#303D46` / Limestone `#F1E8D2` | Blue `#476A87` / Chalk `#E8E7DF` |
| Process | Putty `#C7C7B9` / Slate `#303D46` | Violet `#68506F` / Chalk `#E8E7DF` |
| Contact | Lichen `#56654F` / Limestone `#F1E8D2` | Mist `#CBD3D6` / Slate `#303D46` |

Use the five colors as substantial surfaces, with paired text colors. Map navigation, gallery controls, dialog backdrops, focus, active states, and separators to the same palettes. Replace the near-black page surfaces built on `#07090A` and `#101315`. Rework the bright `#D75B2A` and `#B8763A` treatments in the wordmark, forge, and brand assets so any remaining warm color reads as part of the material rendering. Preserve the color of the original project photography.

## Baseline evidence

The public [sitemap](https://djuppe.art/sitemap.xml) returned the homepage and seven work URLs. On 2026-12-20, all eight returned HTTP 200 in Chromium at 1440 × 1000 and 390 × 844. An invalid work slug returned the branded 404. The pages fit both widths and the first project image on each applicable route decoded. Both full-frame viewer types opened and closed. All three multi-image galleries advanced with the keyboard. The five applicable project pages exposed direct image links with JavaScript disabled. The mobile menu opened, closed on Escape, and returned focus to its toggle. The homepage rendered in reduced motion and mounted the WebGL canvas with motion enabled.

| Surface | What the live baseline showed | Source to migrate |
| --- | --- | --- |
| Homepage and shared navigation | Seven sections with independent surfaces, including Selected Work `#E3E3DF`, Material Intelligence `#101314`, Process `#D5D3CC`, and About `#0B0D0E`. The desktop navigation uses difference blending and the mobile menu uses `#D9D9D4`. | [Homepage](../app/page.tsx), [global styles](../app/globals.css), [navigation](../components/Navigation.tsx) |
| Editorial projects | Observation Tower and Quinta Mira Rio use the pale gray `#D9D9D4` shell. | [Project route](../app/work/%5Bslug%5D/page.tsx), [project styles](../app/globals.css) |
| Featured projects | White Folded Sculpture and Illuminated Lattice use the dark `#121311` shell. Their full-frame viewer uses `#181714`. The homepage also renders the featured-work component. | [Featured page styles](../app/work/%5Bslug%5D/page.module.css), [featured work styles](../components/sections/FeaturedWork.module.css), [full-frame viewer styles](../components/ui/GalleryFrame.module.css) |
| Galleries | Steel and stone, Workshop & Fabrication, and Flowers use cream `#FFF1D6` with slate `#303D46` navigation and viewer surfaces. Two galleries override the text on slate to cream. All three have their own header and section navigation. | [Shared gallery](../components/sections/ProjectGallery.tsx), [gallery styles](../components/sections/ProjectGallery.module.css), [Workshop styles](../components/sections/WorkshopAndFabrication.module.css), [Flowers styles](../components/sections/Flowers.module.css) |
| Error page, browser chrome, and generated assets | The 404 and the viewport/manifest still use `#07090A`. The viewport declares a dark color scheme. The eight public Open Graph images returned 1200 × 630 PNGs. The homepage card was 594,112 bytes, close to the project’s existing share-card budget. Five icon endpoints returned PNGs at the expected sizes. | [404](../app/not-found.tsx), [root metadata](../app/layout.tsx), [manifest](../app/manifest.ts), [brand tokens](../app/_brand/tokens.ts), [share-card history](../CHANGELOG.md) |

## Full-site verification gate

Run this matrix at the end of every phase on the exact build under review. Until the public switch is wired, use a test-only palette override on the branch or preview build. Record the revision and URL, routes, viewports, palette, screenshot or assertion results, and remaining gaps. During the migration, label expected differences and keep their checklist items open.

| Coverage | Required checks |
| --- | --- |
| Every page | Start from the build’s sitemap and reconcile it with [the work registry](../data/projects.ts). Cover `/`, `/work/observation-tower`, `/work/quinta-mira-rio`, `/work/white-folded-sculpture`, `/work/illuminated-lattice`, `/work/stone-displays`, `/work/workshop-and-fabrication`, `/work/flowers`, and an invalid work slug. Capture both palettes at 1440 px and 390 px with fonts loaded. Check 320 px on the homepage and each project template for nav, title, caption, and dialog reflow. Include any new sitemap route automatically. |
| Entire homepage | Inspect the seven sections and their transitions while scrolling. Exercise expanded and condensed nav, mobile menu, Selected Work and the works register, Material Intelligence stage changes, Process, Capabilities, and Contact. Review the hero at several animation positions plus reduced motion and WebGL-disabled fallback. |
| Every project template | Inspect titles, captions, image surrounds, navigation, story, and footer. Exercise register and next-project links where present. Open both viewer types, test keyboard focus and Escape, step each multi-image gallery, and verify direct image links with JavaScript disabled. Check palette state when navigating between the common header and gallery-specific headers. |
| Color and interaction | Compare rendered text and controls with the actual adjacent surfaces, including over imagery and gradients. Check 4.5:1 for ordinary text, 3:1 for qualifying large text, and 3:1 for required control and focus indicators. Cover default, hover, active, selected, and keyboard focus states. Use text or state cues alongside color. [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [WCAG non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) |
| Browser and external surfaces | Verify first paint, persisted preference, system light/dark settings, metadata, canonical URLs, sitemap and robots, manifest, and all icon and Open Graph URLs. Inspect small share thumbnails. Repeat paired mobile rendering and switching checks in Safari/WebKit before release. |

## Phase 1 — Approve the palette on the actual site

- [x] **PAL-01. Establish the deployed baseline.** The evidence above covers every sitemap route, all three project templates, the 404, desktop and phone, both gallery viewer types, no-JavaScript image links, the mobile menu, the WebGL path, and generated image endpoints.
- [ ] **PAL-02. Map both palettes across the real layouts.** Prepare a full-site preview using the seven homepage sections and all three project templates. Assign the remaining roles for About, Capabilities, the page shell, header, menu, links, focus, gallery/viewer chrome, and 404. Check the existing cream galleries against the proposed role assignments with their real images. **Done when** the full-site matrix shows an approved color progression in both palettes, with the role map recording any deliberate artwork exceptions.

## Phase 2 — Establish the shared palette contract

- [ ] **PAL-03. Make color values and usage independent.** Define one shared source for named sRGB colors and palette mappings, with access for CSS, generated images, and WebGL. Expose semantic foreground/surface pairs so a component can use a different approved pair without copying hex values or branching on palette name. Include link, muted text, line, focus, backdrop, and status roles. **Done when** both palettes define the same required roles, all approved pairs pass contrast tests, and the full-site matrix shows the contract works on a representative shared component before the migration expands.
- [ ] **PAL-04. Set the default and preference at the root.** Render Blue & Limestone as the static default and restore a valid stored choice before first visible paint. Keep the project routes statically generated and preserve their URLs. A missing, invalid, or inaccessible preference uses Blue & Limestone. **Done when** fresh, returning, no-JavaScript, storage-restricted, and system light/dark sessions show the expected state without a legacy-color flash or hydration errors.

## Phase 3 — Migrate every page and component state

- [ ] **PAL-05. Apply the role pairs to the homepage and shared interface.** Migrate all seven sections, the two states of the fixed navigation, the mobile menu, status, skip link, focus, decoration, and footer. Give navigation an explicit readable treatment where difference blending inverts the palette or fails over imagery. **Done when** both palettes read coherently through a full scroll and the recorded navigation and section-state checks pass.
- [ ] **PAL-06. Apply the same roles to every project route and the 404.** Migrate the editorial project shell, featured work on the homepage and detail routes, all three gallery layouts, both viewers, their captions and controls, and the error page. Use the existing shared components to carry the same pairings across entry points. **Done when** every route passes the matrix, project layout and image framing match the baseline, and viewers and direct image links retain their behavior.

## Phase 4 — Reconcile artwork, icons, and browser metadata

- [ ] **PAL-07. Apply the palette to the hero’s rendered artwork.** Update the CSS stage, stepped wordmark, SVG fallback, forge material and lighting, shader colors, and Material Intelligence specimens from the approved art roles. Update scene colors when the palette changes and retain the established motion and fallback paths. **Done when** WebGL and fallback show the same palette direction, copy and navigation remain readable at moving highlights, and switching works with WebGL enabled, unavailable, and reduced motion.
- [ ] **PAL-08. Align generated brand outputs with the default.** Use Blue & Limestone as the deterministic public treatment for Open Graph artwork, install and Apple icons, and manifest colors. Set the default browser chrome from the same source and update theme color on a visitor’s switch where supported. **Done when** all canonical routes and generated endpoints pass the matrix, Open Graph images stay at 1200 × 630 and within the project’s existing roughly 600 KB budget, and maskable icons fit their safe area. Compare every card against its route title and image.

## Phase 5 — Connect the named palette switch

- [ ] **PAL-09. Make the same control reachable throughout the site.** Use one shared control and one root palette state in the desktop nav, mobile menu, and the galleries’ own headers. Present both palette names and communicate the active state through the control. Keep the current route, anchor, scroll position, and focus on switch. **Done when** keyboard and touch can switch both ways on every public template, the 404 can return to the site with the selection intact, and reloads, direct project links, and browser back/forward keep the stored choice.

## Phase 6 — Verify the release against the whole site

- [ ] **PAL-10. Run the full matrix on a deploy preview before release.** Run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`. Attach the route and state results, desktop and phone visual comparisons, and generated-asset checks for both palettes. Release the public switch and palette changes together once the deploy preview passes.
- [ ] **PAL-11. Verify the production build after release.** Re-run the matrix against [djuppe.art](https://djuppe.art/), confirm the default and the persisted choice on the deployed pages, and fetch the actual advertised share cards and install assets. Compare the production screenshots and colors with the approved deploy preview. **Done when** results are recorded against the production revision and any regressions have been resolved or the palette release has been rolled back.

