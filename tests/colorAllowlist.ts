// Every color literal allowed outside app/_palette/palette.ts (A12). Anything else fails
// tests/colorLiterals.test.ts.

type Exception = { file: string; literal: string; count: number; reason: string };

/** These stay: none of them is a palette color. */
export const exceptions: Exception[] = [
  // Masks: only the alpha is used, so the color never reaches the screen.
  { file: "app/globals.css", literal: "black", count: 1, reason: "hero grid mask" },
  { file: "app/globals.css", literal: "rgb(0 0 0 / 60%)", count: 1, reason: "hero grid mask" },

  // The survey datum is drawn over photographs, so its tones follow the photo and not the palette.
  { file: "app/globals.css", literal: "rgb(242 243 239 / 62%)", count: 2, reason: "light datum over a photograph" },
  { file: "app/globals.css", literal: "rgb(242 243 239 / 88%)", count: 1, reason: "light datum label over a photograph" },
  { file: "app/globals.css", literal: "rgb(0 0 0 / 30%)", count: 1, reason: "light datum shadow over a photograph" },
  { file: "app/globals.css", literal: "rgb(0 0 0 / 55%)", count: 1, reason: "light datum label shadow over a photograph" },
  { file: "app/globals.css", literal: "rgb(17 20 18 / 78%)", count: 2, reason: "dark datum over a photograph" },
  { file: "app/globals.css", literal: "rgb(0 0 0 / 20%)", count: 1, reason: "dark datum shadow over a photograph" },
  { file: "app/globals.css", literal: "rgb(17 20 18 / 92%)", count: 1, reason: "dark datum label over a photograph" },
  { file: "app/globals.css", literal: "rgb(255 255 255 / 25%)", count: 1, reason: "dark datum label shadow over a photograph" },

  // Shader arithmetic that only looks like a color.
  { file: "components/three/ForgeAtmosphere.tsx", literal: "vec3(0.2126, 0.7152, 0.0722)", count: 1, reason: "luminance weights" },
  { file: "components/three/forgeShaders.ts", literal: "vec3(0.71, 0.113, 0.419)", count: 1, reason: "noise hash constants" },
];

/**
 * Not yet moved to palette roles. The counts are exact: a new literal fails the test, and so does
 * removing one without lowering its count. Each phase takes its entries out as it lands.
 */
export const pending: Record<string, { count: number; phase: string }> = {
  "app/_brand/filament.ts": { count: 5, phase: "R7" },
  "app/_brand/mark.tsx": { count: 5, phase: "R7" },
  "app/_brand/motif.tsx": { count: 19, phase: "R7" },
  "app/_brand/tokens.ts": { count: 13, phase: "R7" },
  "app/globals.css": { count: 216, phase: "R3, R4 (header), R5 (hero)" },
  "app/layout.tsx": { count: 3, phase: "R3 (skip link), R6 (theme color)" },
  "app/manifest.ts": { count: 2, phase: "R6" },
  "app/not-found.tsx": { count: 1, phase: "R3" },
  "app/opengraph-image.tsx": { count: 15, phase: "R7" },
  "app/work/[slug]/opengraph-image.tsx": { count: 16, phase: "R7" },
  "app/work/[slug]/page.module.css": { count: 2, phase: "R3" },
  "components/sections/FeaturedWork.module.css": { count: 13, phase: "R3" },
  "components/sections/Flowers.module.css": { count: 2, phase: "R3" },
  "components/sections/HeroWordmark.tsx": { count: 33, phase: "R5" },
  "components/sections/ProcessSection.tsx": { count: 2, phase: "R3" },
  "components/sections/ProjectGallery.module.css": { count: 6, phase: "R3" },
  "components/sections/SelectedWorks.module.css": { count: 1, phase: "R3" },
  "components/sections/SteelAndStone.module.css": { count: 1, phase: "R3" },
  "components/sections/WorkshopAndFabrication.module.css": { count: 2, phase: "R3" },
  "components/three/ForgeFallback.tsx": { count: 13, phase: "R5 (retired, A17)" },
  "components/three/ForgeScene.tsx": { count: 9, phase: "R5" },
  "components/three/forgeShaders.ts": { count: 4, phase: "R5" },
  "components/three/useForgeEnvironment.ts": { count: 6, phase: "R5" },
  "components/ui/GalleryFrame.module.css": { count: 6, phase: "R3" },
};
