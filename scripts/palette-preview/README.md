# Palette preview

Type: guide  
Status: open  
Last verified: 2026-12-20 at `fbbac8f` plus the R6 switch changes

The R1 preview tool for [the palette rollout plan](../../plans/PALETTE_ROLLOUT.md). It applies either palette to the real pages through `<html data-palette>`, following [the approved role map](../../plans/PALETTE_ROLLOUT.md#approved-role-map).

| File | What it does |
|---|---|
| `map.mjs` | Names and labels for the two palettes. Roles live in `app/_palette/palette.ts`. |
| `switch.mjs` | The approved R4 mockup of the palette swatches (A18) in the headers and phone menu. R6 built the public switch, and the mock stands aside where it exists. |
| `render.mjs` | Headless captures of every route and state in the plan's matrix, in both palettes, at 1440, 390 and 320 px. Writes `out/index.html` (side by side), `out/contrast.json`, and checks direct image links with JavaScript off. |
| `live.mjs` | A visible test window with palette switching (keys 1–3), page and section jumps, a copper finder (c outlines, n steps through), phone width, ribbon comparisons, slow-phone simulation (s), replay (r) and hide (h). Closing its window quits it. The top fade comparison applies to builds from before R4. |
| `shared.mjs` | Browser setup shared by the preview scripts. |
| `capture-ribbon.mjs` | Generates the desktop and phone WebP stills and their embedded previews from the first drawn WebGL frame. |

`out/` is ignored by git, and each `render.mjs` run replaces it.

## Running

`playwright-core` is not a project dependency. Point `PLAYWRIGHT_CORE` at an installed copy's `index.mjs`, and `CHROME_PATH` at a Chrome binary if it isn't in the default macOS location.

```sh
npm run build && npm start -- -p 3123   # the build under review
BASE_URL=http://localhost:3123 PLAYWRIGHT_CORE=/path/to/node_modules/playwright-core/index.mjs node scripts/palette-preview/render.mjs
BASE_URL=http://localhost:3123 PLAYWRIGHT_CORE=/path/to/node_modules/playwright-core/index.mjs node scripts/palette-preview/live.mjs
```

Without `BASE_URL` both scripts read `https://djuppe.art`, which shows the palettes only as far as the released phases go. To narrow a run, set `ROUTES=/,/work/flowers`, `WIDTHS=390` or `PALETTES=bl`. Add `today` to `PALETTES` for a baseline.

## Regenerating the ribbon stills

With `cwebp` installed and the running build serving the current scene, run:

```sh
BASE_URL=http://localhost:3123 PLAYWRIGHT_CORE=/path/to/node_modules/playwright-core/index.mjs node scripts/palette-preview/capture-ribbon.mjs
```

Both palettes share the transparent ribbon and apply their hero colors behind it. The capture matrix uses the site's actual rendering for reduced motion and disabled WebGL. Its contrast check covers text against flat backgrounds and gradients' base colors. Text over photographs and the header are judged by eye.

Since R2 the colors come from [`app/_palette/palette.ts`](../../app/_palette/palette.ts), which Node reads directly (22.18 or later; a module-type warning is expected). The pages follow `<html data-palette>`, which both scripts set.
