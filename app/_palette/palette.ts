// The one place a color is written (A12): tests/colorLiterals.test.ts fails on a color literal
// anywhere else. Roles follow the approved role map in plans/PALETTE_ROLLOUT.md.
//
// Every value is sRGB. How each renderer takes it:
// - CSS: the custom properties from paletteCss(), put in the initial document by app/layout.tsx.
// - Satori (share images, icons): the hex string as it is. Satori resolves no custom properties.
// - three.js: new Color(hex) or a color prop, which converts sRGB to linear itself.
// - GLSL: each channel divided by 255 as a vec3, then srgbToLinear() in the shader.
// - SVG: a custom property in the page, or the hex string when generated outside it.
//
// scripts/palette-preview/ imports this file straight into Node, so it keeps to erasable
// TypeScript and imports nothing.

export const colors = {
  blue: "#476A87",
  limestone: "#F1E8D2",
  slate: "#303D46",
  chalk: "#E8E7DF",
  putty: "#C7C7B9",
  violet: "#68506F",
  lichen: "#56654F",
  mist: "#CBD3D6",
  // Coppers (A7, A23): each reaches 4.5:1 on the surfaces named.
  copper: "#E4A57A", // Slate; also the soft warm glow
  copperSienna: "#9A4A26", // Limestone and Chalk
  copperUmber: "#7A3315", // Putty
  copperClay: "#8C3F1E", // Mist
  copperBlush: "#F5D6BA", // Violet and Lichen
  copperCream: "#F8E2CC", // Blue
} as const;

/** Fixed materials for the homepage wordmark, shared by both site palettes. */
export const heroWordmarkColors = {
  copperEdge: ["#ffd2a5", "#b26b4a", "#ffe4c7", "#bd744a", "#7d422d"],
  copperSide: ["#624033", "#351f1c", "#895139", "#4b2a25"],
  face: ["#fff7e7", "#fff4e0", "#f9ebd3", "#f2dfc2"],
  edgeOutline: "#c27b56",
  sideOutline: "#33211e",
  faceOutline: "#1c1010",
  shine: "#ffffff",
  shadow: "#010305",
} as const;

/** Fixed ribbon materials and lighting (A24). Both palettes use the same rendered metal. */
export const forgeColors = {
  amber: "#B8763A",
  ember: "#D75B2A",
  violet: colors.violet,
  blue: colors.blue,
  steel: "#61676A",
  steelEdge: "#B3B7B7",
  warmWeld: "#77614F",
  coolWeld: "#4D5F70",
  hotLight: "#D98554",
  ambientLight: "#8B9296",
  fillLight: "#E7EDF0",
  rimLight: "#435F87",
  keyLight: "#FFF7E8",
  studioFloor: "#0D1012",
  studioCeiling: "#222629",
} as const;

/** Stage lighting shared by both panel colors. The backdrop screens these lights over the panel. */
const materialLighting = {
  "--material-light-cutting": "radial-gradient(circle at 80% 45%, #566064, #101314 34%)",
  "--material-light-folding": "linear-gradient(115deg, #0A0B0C 30%, #727778 50%, #121415 51%)",
  "--material-light-welding": "radial-gradient(ellipse at 74% 48%, #7E5744, #30232D 20%, #101314 48%)",
  "--material-light-grinding": "radial-gradient(circle at 72% 48%, #D9D4BC 0 1%, #AD572C 2%, #2A1A19 14%, #101314 42%)",
  "--material-light-heating": "linear-gradient(100deg, #101314 54%, #516675 60%, #81586D 68%, #AE794E 74%, #121415 83%)",
  "--material-light-joining": "radial-gradient(circle at 72% 45%, #8C9190, #262A2B 24%, #101314 52%)",
  "--material-light-balancing": "linear-gradient(155deg, #111415 50%, #5D6262 50.2%, #0D0F10 53%)",
  "--material-light-finishing": "radial-gradient(ellipse at 78% 50%, #D0D1CA, #4B5051 9%, #141718 37%, #101314 60%)",
  "--material-light-rest": "radial-gradient(circle at 78% 45%, #2B3033, #101314 46%)",
  "--material-specimen-shadow": "#000000",
};

export type ColorName = keyof typeof colors;
export type Colors = Record<ColorName, string>;

export type PairName = "hero" | "gallery" | "panel" | "process" | "contact";
/** A pair, or a surface whose pair depends on the palette (A20). */
export type SurfaceName = PairName | "about";
export type PaletteName = "blue-limestone" | "slate-chalk";

export const DEFAULT_PALETTE: PaletteName = "blue-limestone";

type Definition = {
  label: string;
  /** The cool end of the header line. */
  cool: ColorName;
  about: PairName;
  pairs: Record<PairName, { bg: ColorName; text: ColorName; accent: ColorName }>;
};

const definitions: Record<PaletteName, Definition> = {
  "blue-limestone": {
    label: "Blue & Limestone",
    cool: "blue",
    about: "panel",
    pairs: {
      hero: { bg: "blue", text: "limestone", accent: "copperCream" },
      gallery: { bg: "limestone", text: "slate", accent: "copperSienna" },
      panel: { bg: "slate", text: "limestone", accent: "copper" },
      process: { bg: "putty", text: "slate", accent: "copperUmber" },
      contact: { bg: "lichen", text: "limestone", accent: "copperBlush" },
    },
  },
  "slate-chalk": {
    label: "Slate & Chalk",
    cool: "violet",
    about: "hero",
    pairs: {
      hero: { bg: "slate", text: "chalk", accent: "copper" },
      gallery: { bg: "chalk", text: "slate", accent: "copperSienna" },
      panel: { bg: "blue", text: "chalk", accent: "copperCream" },
      process: { bg: "violet", text: "chalk", accent: "copperBlush" },
      contact: { bg: "mist", text: "slate", accent: "copperClay" },
    },
  },
};

const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** GLSL expression for an sRGB color, converted to linear by GLSL_COLOR at render time. */
export function glslSrgb(hex: string) {
  return `srgbToLinear(vec3(${channels(hex).map((value) => (value / 255).toFixed(6)).join(", ")}))`;
}

/** Moves `from` toward `to` by `amount` (0 to 1) in sRGB. */
export function mix(from: string, to: string, amount: number) {
  const end = channels(to);
  return `#${channels(from)
    .map((value, i) => Math.round(value + (end[i] - value) * amount).toString(16).padStart(2, "0"))
    .join("")}`;
}

/** A hex color at `amount` opacity (0 to 1), for renderers without color-mix(). */
export function alpha(hex: string, amount: number) {
  return `${hex}${Math.round(amount * 255).toString(16).padStart(2, "0")}`;
}

function luminance(hex: string) {
  const [r, g, b] = channels(hex)
    .map((value) => value / 255)
    .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio between two opaque hex colors. */
export function contrast(a: string, b: string) {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

/** Secondary text: the text color taken as far toward the background as 4.6:1 allows. */
function mutedText(text: string, bg: string) {
  let muted = text;
  for (let step = 0; step <= 60; step++) {
    const candidate = mix(text, bg, step / 100);
    if (contrast(candidate, bg) >= 4.6) muted = candidate;
  }
  return muted;
}

const fade = (color: string, percent: number) => `color-mix(in srgb, ${color} ${percent}%, transparent)`;

/** The custom properties a surface hands to everything inside it. */
function surfaceRoles({ bg, text, muted, accent }: Pair) {
  return {
    "--surface-bg": bg,
    "--surface-text": text,
    "--surface-muted": muted,
    "--surface-link": text,
    "--surface-accent": accent, // section labels, hover text, current page
    "--surface-focus": accent,
    "--surface-selected": accent, // the marked control in a set
    "--surface-active-text": text,
    "--surface-active-accent": accent,
    "--surface-active-rule": fade(accent, 70),
    "--surface-separator": fade(text, 24),
    "--surface-control-border": fade(text, 45),
    "--surface-hover-fill": fade(text, 8),
    "--surface-inverse-bg": text, // filled hover and focus, text selection
    "--surface-inverse-text": bg,
    "--surface-photo": mix(bg, text, 0.08),
    "--surface-backdrop": mix(bg, "#000000", 0.2), // behind the full-frame viewer
    "--surface-shade": mix(bg, "#000000", 0.3), // the hero's vignette and scanlines
  };
}

export type Pair = { bg: string; text: string; muted: string; accent: string };
export type Palette = {
  label: string;
  pairs: Record<PairName, Pair>;
  /** The browser toolbar and the installed app's chrome: the palette's panel color. */
  themeColor: string;
  /** Custom properties for the document as a whole. */
  root: Record<string, string>;
  surfaces: Record<SurfaceName, ReturnType<typeof surfaceRoles>>;
};

/** Both palettes, resolved from the named colors. */
export function createPalettes(source: Colors = colors): Record<PaletteName, Palette> {
  const resolve = ({ label, cool, about, pairs: names }: Definition): Palette => {
    const pairs = Object.fromEntries(
      Object.entries(names).map(([name, { bg, text, accent }]) => [
        name,
        { bg: source[bg], text: source[text], muted: mutedText(source[text], source[bg]), accent: source[accent] },
      ]),
    ) as Record<PairName, Pair>;
    const surfaces = Object.fromEntries(
      Object.entries({ ...pairs, about: pairs[about] }).map(([name, pair]) => [name, surfaceRoles(pair)]),
    ) as Palette["surfaces"];
    const root = {
      "--palette-glow": source.copper,
      "--palette-cool": source[cool],
      "--palette-scrollbar-thumb": pairs.panel.bg,
      "--palette-scrollbar-track": pairs.gallery.bg,
    };
    return { label, pairs, themeColor: pairs.panel.bg, root, surfaces };
  };
  return {
    "blue-limestone": resolve(definitions["blue-limestone"]),
    "slate-chalk": resolve(definitions["slate-chalk"]),
  };
}

const rule = (selector: string, properties: Record<string, string>) =>
  `${selector}{${Object.entries(properties).map(([name, value]) => `${name}:${value}`).join(";")}}`;

/**
 * The stylesheet for both palettes. The default applies with no attribute at all; the other
 * takes over when <html data-palette> names it. An element opts in with data-surface.
 */
export function paletteCss(palettes = createPalettes()) {
  const names = [DEFAULT_PALETTE, ...(Object.keys(palettes) as PaletteName[]).filter((name) => name !== DEFAULT_PALETTE)];
  return names
    .flatMap((name) => {
      const { root, surfaces } = palettes[name];
      const scope = name === DEFAULT_PALETTE ? "" : `:root[data-palette="${name}"]`;
      return [
        rule(scope || ":root", root),
        ...Object.entries(surfaces).map(([surface, roles]) => rule(`${scope} [data-surface="${surface}"]`.trim(), roles)),
      ];
    })
    .concat(rule(".material-section", materialLighting))
    .join("\n");
}
