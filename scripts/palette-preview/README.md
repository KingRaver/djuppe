# Palette preview

Type: guide  
Status: open  
Last verified: 2026-12-20 at `871b259` plus the R4 header

The R1 preview tool for [the palette rollout plan](../../plans/PALETTE_ROLLOUT.md). It shows either palette on the real pages, following [the approved role map](../../plans/PALETTE_ROLLOUT.md#approved-role-map). Since R3 the pages take their colors from the site itself, and since R4 so does the header. The tool adds CSS only for what later phases still own.

| File | What it does |
|---|---|
| `map.mjs` | The CSS for what is not yet on palette roles: the Material Intelligence specimen (R5). Roles themselves live in `app/_palette/palette.ts`. |
| `switch.mjs` | The approved R4 mockup of the palette swatches (A18) in the headers and phone menu. R6 builds the public switch. |
| `render.mjs` | Headless captures of every route and state in the plan's matrix, in both palettes, at 1440, 390 and 320 px. Writes `out/index.html` (side by side), `out/contrast.json`, and checks direct image links with JavaScript off. |
| `live.mjs` | A visible test window with palette switching (keys 1–3), page and section jumps, a copper finder (c outlines, n steps through), phone width, ribbon comparisons, slow-phone simulation (s), replay (r) and hide (h). The top fade comparison applies to builds from before R4. |
| `shared.mjs` | Browser setup and the ribbon still used by both. |

`out/` is ignored by git, and each `render.mjs` run replaces it.

## Running

`playwright-core` is not a project dependency. Point `PLAYWRIGHT_CORE` at an installed copy's `index.mjs`, and `CHROME_PATH` at a Chrome binary if it isn't in the default macOS location.

```sh
npm run build && npm start -- -p 3123   # the build under review
BASE_URL=http://localhost:3123 PLAYWRIGHT_CORE=/path/to/node_modules/playwright-core/index.mjs node scripts/palette-preview/render.mjs
BASE_URL=http://localhost:3123 PLAYWRIGHT_CORE=/path/to/node_modules/playwright-core/index.mjs node scripts/palette-preview/live.mjs
```

Without `BASE_URL` both scripts read `https://djuppe.art`, which shows the palettes only as far as the released phases go. To narrow a run, set `ROUTES=/,/work/flowers`, `WIDTHS=390` or `PALETTES=bl`. Add `today` to `PALETTES` for a baseline.

## What the captures do not show

- **Still-first ribbon.** Simulated until R5, including the reduced-motion and no-WebGL captures.
- **Contrast check.** It covers text against flat backgrounds and gradients' base colors. Text over photographs, and the header, are judged by eye.

Since R2 the colors come from [`app/_palette/palette.ts`](../../app/_palette/palette.ts), which Node reads directly (22.18 or later; a module-type warning is expected). The pages follow `<html data-palette>`, which both scripts set.
