import { DEFAULT_PALETTE, alpha, colors, createPalettes } from "../_palette/palette";

// Satori resolves no CSS variables, so the generated imagery reads the default palette's values
// here. Shared links and install icons take the homepage hero's blue.
const palette = createPalettes()[DEFAULT_PALETTE];
const { bg, text, muted } = palette.pairs.hero;

export const brand = {
  bg,
  text,
  muted,
  /** The warm accent in artwork: a full copper on Blue, where accent text turns pale (A7). */
  copper: colors.copper,
  copperDeep: colors.copperSienna,
  copperPale: colors.copperCream,
  /** The cool corner light, and the darker tone behind the scanlines. */
  cool: colors.slate,
  shade: palette.surfaces.hero["--surface-shade"],
} as const;

export const display = "Big Shoulders Display";
export const mono = "IBM Plex Mono";

/** Horizontal scanlines — the CRT/mill-finish texture that keeps flat gradients from looking synthetic. */
export const scanlines = `repeating-linear-gradient(180deg, ${alpha(brand.shade, 0)} 0px, ${alpha(brand.shade, 0)} 2px, ${alpha(brand.shade, 0.3)} 3px, ${alpha(brand.shade, 0.3)} 4px)`;

/**
 * Film grain as an inline SVG turbulence field. resvg (the rasteriser behind
 * ImageResponse) renders feTurbulence, so this needs no binary asset.
 *
 * Only the icons carry it. Noise is incompressible and PNG is the only format
 * ImageResponse emits, so grain takes a 1200x630 card past the ~600KB ceiling
 * above which WhatsApp drops the thumbnail entirely.
 */
export function grain(opacity = 0.12, frequency = 0.42) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="${frequency}" numOctaves="1" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="240" height="240" filter="url(#n)" opacity="${opacity}"/></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
