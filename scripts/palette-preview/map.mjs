// What the site does not yet take from the palette, laid over the real pages inside the preview
// and capture windows only. R3 moved every page and component onto its roles, which leaves the
// header (R4) and the Material Intelligence specimen (R5). render.mjs and live.mjs both read this.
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
    // Header: R4 designs the real treatment. Until then it takes the text color of whatever
    // surface is under it (see followHeader), so captures stay readable.
    `.nav::after{background:linear-gradient(90deg,transparent,var(--palette-glow) 22%,var(--palette-cool) 62%,transparent) !important;}`,
    `.nav{mix-blend-mode:normal !important;color:var(--mock-nav,var(--surface-text)) !important;}`,
  ].join("\n");
}

// Runs in the page. Keeps the placeholder header color matched to the surface beneath it.
export function followHeader() {
  const nav = document.querySelector(".nav");
  if (!nav) return;
  const under = document.elementsFromPoint(innerWidth / 2, nav.offsetHeight / 2)
    .find((el) => !nav.contains(el) && !el.closest("#mock-switch"));
  const color = under && getComputedStyle(under).getPropertyValue("--surface-text").trim();
  if (color) nav.style.setProperty("--mock-nav", color);
  else nav.style.removeProperty("--mock-nav");
}
