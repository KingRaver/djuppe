# Palette preview

Type: guide  
Status: open  
Last verified: 2026-12-20 at `304efe0` plus the R2 changes

The R1 preview tool for [the palette rollout plan](../../plans/PALETTE_ROLLOUT.md). It applies either palette to the real pages with injected CSS, without changing any component. It applies [the approved role map](../../plans/PALETTE_ROLLOUT.md#approved-role-map).

| File | What it does |
|---|---|
| `map.mjs` | The role map: which pair each surface and state takes, and the CSS for it. Change a role here. |
| `render.mjs` | Headless captures of every route and state in the plan's matrix, in both palettes, at 1440, 390 and 320 px. Writes `out/index.html` (side by side), `out/contrast.json`, and checks direct image links with JavaScript off. |
| `live.mjs` | A visible test window with a switcher: palettes (keys 1–3), jumps to sections and pages, a copper finder (c outlines, n steps through), a phone-width button, the still-first load beside today's, slow-phone simulation (s), replay (r) and hide (h). |
| `shared.mjs` | Browser setup and the ribbon still used by both. |

`out/` is ignored by git, and each `render.mjs` run replaces it.

## Running

`playwright-core` is not a project dependency. Point `PLAYWRIGHT_CORE` at an installed copy's `index.mjs`, and `CHROME_PATH` at a Chrome binary if it isn't in the default macOS location.

```sh
npm run build && npm start -- -p 3123   # the build under review
BASE_URL=http://localhost:3123 PLAYWRIGHT_CORE=/path/to/node_modules/playwright-core/index.mjs node scripts/palette-preview/render.mjs
PLAYWRIGHT_CORE=/path/to/node_modules/playwright-core/index.mjs node scripts/palette-preview/live.mjs
```

Without `BASE_URL` both scripts read `https://djuppe.art`. To narrow a run, set `ROUTES=/,/work/flowers`, `WIDTHS=390` or `PALETTES=bl`. Add `today` to `PALETTES` for a baseline.

## What the captures do not show

- **Header.** R4 designs it. The preview only matches its text to the surface underneath.
- **Still-first ribbon.** Simulated until R5, including the reduced-motion and no-WebGL captures.
- **Contrast check.** It covers text against flat backgrounds and gradients' base colors. Text over photographs, and the header, are judged by eye.

Since R2 the colors come from [`app/_palette/palette.ts`](../../app/_palette/palette.ts), which Node reads directly (22.18 or later; a module-type warning is expected). Surfaces already on palette roles follow `<html data-palette>`, which both scripts set. The overrides cover the rest until R3 to R6 move them over.
