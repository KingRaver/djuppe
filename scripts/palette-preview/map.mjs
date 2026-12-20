// Short labels for the site's palette names in the preview controls and capture filenames.
import { createPalettes } from "../../app/_palette/palette.ts";

const palettes = createPalettes();
export const PALETTE_NAMES = { bl: "blue-limestone", sc: "slate-chalk" };
export const PALETTES = Object.fromEntries(
  Object.entries(PALETTE_NAMES).map(([key, name]) => [key, palettes[name].label]),
);
