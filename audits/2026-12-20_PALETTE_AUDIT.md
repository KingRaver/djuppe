# Djuppe palette audit — 2026-12-20

Type: audit  
Status: complete  
Last verified: 2026-12-20 at `c7037b9`  
Remediation plan: [plans/PALETTE_ROLLOUT.md](../plans/PALETTE_ROLLOUT.md)

**Auditor:** Codex, for the Djuppe palette rollout.  
**Baseline:** Local `feat/flowers-gallery` at `c7037b9`. The tracked tree was clean. The previous checklist and palette prototypes were untracked. Source citations refer to the local commit. Browser observations refer to the deployed site.  
**Scope:** Page surfaces and text, navigation, project templates and viewers, hero artwork, browser metadata, share cards, and install icons.

## Method

- Read the stylesheet, root layout, homepage, project route and registry, navigation, galleries and viewers, hero renderers, and metadata and image routes. Compared their effective color ownership with the chosen palette mockup.
- Reconciled the deployed sitemap with the work registry. Opened all listed routes and an invalid work slug in Chromium at 1440 × 1000 and 390 × 844. Captured full-page screenshots and sampled computed colors, image decoding, menu and dialog behavior, and the homepage motion paths. [Sitemap](https://djuppe.art/sitemap.xml) · [Registry](../data/projects.ts#L204)
- Opened every advertised Open Graph image and the icon endpoints and checked their HTTP responses and PNG dimensions. Read the manifest and the viewport metadata separately.
- Verified the baseline checkout with `npm test` (5 passed) and `npm run typecheck` (exit 0). Ran those checks against the current checkout with its tracked files clean. The deploy-preview build and Safari/WebKit checks are rollout tasks.

**Severity:** Medium identifies a shared-contract or user-visible consistency issue. Low identifies a limited palette difference or an output-specific concern.

## System state observed at baseline

- The homepage and all seven public work pages returned HTTP 200 at both viewports. An invalid work slug returned the branded 404. The first applicable project image decoded on every rendered page and there was no page-level horizontal overflow at the sampled widths.
- Both viewer implementations opened and closed. All three multi-image galleries advanced with the keyboard. With JavaScript disabled, direct gallery image links from the five applicable project pages returned HTTP 200. The mobile menu closed with Escape and restored focus.
- The homepage rendered with reduced motion and mounted the hero WebGL canvas with motion enabled.
- All eight advertised share cards returned HTTP 200 as 1200 × 630 PNGs. The homepage card was 594,112 bytes. Five icon endpoints returned PNGs at their expected dimensions.

## Findings

### DA-01 — Page surfaces use several independent palettes (Medium)

- **Evidence:** The deployed homepage uses `#07090A` at the page shell, `#E3E3DF` for Selected Work, `#101314` for Material Intelligence, `#D5D3CC` for Process, and `#0B0D0E` for About. Editorial project pages use `#D9D9D4`, featured details use `#121311`, and the three dedicated galleries use `#FFF1D6` with `#303D46`. Comparable surfaces have different color owners. [Global styles](../app/globals.css#L7) · [Featured detail styles](../app/work/%5Bslug%5D/page.module.css#L1) · [Gallery styles](../components/sections/ProjectGallery.module.css#L1)
- **Impact:** A palette change at the root currently reaches only part of the site. Homepage-to-project navigation exposes the visual seams.

### DA-02 — Navigation and viewers have separate color and state paths (Medium)

- **Evidence:** The common header uses difference blending and yields to dedicated headers on three gallery routes. The full-frame viewer uses `#181714`; the multi-image viewer uses slate, with Workshop & Fabrication and Flowers overriding its foreground. [Navigation](../components/Navigation.tsx#L22) · [Header blending](../app/globals.css#L148) · [Full-frame viewer](../components/ui/GalleryFrame.module.css#L44) · [Multi-image viewer](../components/sections/ProjectGallery.module.css#L1)
- **Impact:** A palette control in the common header alone would leave three project routes without access to the switch. Blended headers and color overrides need contrast checks in their real contexts.

> **Correction 2026-12-20 (DA-02):** The header-blending link points four lines early. The rule is at [`app/globals.css#L152`](../app/globals.css#L152). The original text above is kept as recorded.

### DA-03 — Hero renderers and experiments encode their own colors (Medium)

- **Evidence:** The stepped wordmark, static forge illustration, and shader define their colors independently. The shader embeds the ember and amber values directly. Material Intelligence uses separate stage gradients. [Wordmark](../components/sections/HeroWordmark.tsx#L14) · [Forge fallback](../components/three/ForgeFallback.tsx#L6) · [Shader](../components/three/forgeShaders.ts#L60) · [Material stages](../app/globals.css#L1026)
- **Impact:** A CSS-only palette change leaves visible color differences between rendered hero states and can change copy contrast over moving highlights.

> **Correction 2026-12-20 (DA-03):** The material-stage link points early. The stage gradients start at [`app/globals.css#L1040`](../app/globals.css#L1040). The finding also leaves out three files that set their own colors: the 3D scene's lights and materials in [`components/three/ForgeScene.tsx`](../components/three/ForgeScene.tsx), and the share-image art in [`app/_brand/motif.tsx`](../app/_brand/motif.tsx) and [`app/_brand/filament.ts`](../app/_brand/filament.ts). The plan's [color inventory](../plans/PALETTE_ROLLOUT.md#color-inventory) lists every file. The original text above is kept as recorded.

> **Correction 2026-12-20 ([documentation audit](2026-12-20_DOCS_AUDIT.md) DA-15):** `components/three/ForgeFallback.tsx` was removed in `cbcea5c` (A17), so the Forge fallback link above no longer resolves. The original text above is kept as recorded.

### DA-04 — Browser chrome and the 404 retain the near-black treatment (Medium)

- **Evidence:** The deployed viewport metadata reports `theme-color: #07090a` and `color-scheme: dark`. The manifest background and theme are also `#07090a`, and the branded 404 uses the same near-black page background. [Viewport](../app/layout.tsx#L36) · [Manifest](../app/manifest.ts#L11) · [404 styles](../app/globals.css#L1792)
- **Impact:** Browser chrome, installed launch surfaces, and error pages can present a different visual system from the main site.

> **Correction 2026-12-20 (DA-04):** The 404 link points four lines late. The rule starts at [`app/globals.css#L1788`](../app/globals.css#L1788). The original text above is kept as recorded.

### DA-05 — Share art and icons have a parallel palette source (Low)

- **Evidence:** The image generators use literal color values through `app/_brand/tokens.ts` and their own gradients. The deployed home share card is close to the roughly 600 KB budget recorded in the changelog. [Brand values](../app/_brand/tokens.ts#L1) · [Homepage share renderer](../app/opengraph-image.tsx) · [Project share renderer](../app/work/%5Bslug%5D/opengraph-image.tsx) · [Share-card size history](../CHANGELOG.md#L39)
- **Impact:** A palette migration needs a canonical share treatment and a size check to preserve recognizability and thumbnail delivery.
