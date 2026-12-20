// What the site does not yet take from the palette, laid over the real pages inside the preview
// and capture windows only. R3 moved every page and component onto its roles, which leaves the
// Material Intelligence specimen (R5). render.mjs and live.mjs both read this.
import { createPalettes } from "../../app/_palette/palette.ts";

const palettes = createPalettes();
export const PALETTE_NAMES = { bl: "blue-limestone", sc: "slate-chalk" };
export const PALETTES = Object.fromEntries(
  Object.entries(PALETTE_NAMES).map(([key, name]) => [key, palettes[name].label]),
);

export function css() {
  const mix = (name, pct) => `color-mix(in srgb, var(${name}) ${pct}%, transparent)`;
  return [
    // Specimen ring and axes (R5).
    `.specimen-ring{border-color:${mix("--surface-text", 30)} !important;border-top-color:${mix("--surface-text", 68)} !important;}`,
    `.material-section[data-stage="4"] .specimen-ring{border-top-color:var(--palette-glow) !important;border-right-color:var(--palette-cool) !important;}`,
    `.specimen-axis-x,.specimen-axis-y{background:var(--surface-separator) !important;}`,
  ].join("\n");
}
