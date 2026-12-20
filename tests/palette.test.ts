import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  DEFAULT_PALETTE,
  colors,
  contrast,
  createPalettes,
  paletteCss,
  type PaletteName,
} from "../app/_palette/palette";

const palettes = createPalettes();
const names = Object.keys(palettes) as PaletteName[];
const approvedPairs = names.flatMap((name) =>
  Object.entries(palettes[name].pairs).map(([pair, roles]) => ({ name, pair, ...roles })),
);

describe("palette contract", () => {
  it("gives both palettes the same surfaces and roles", () => {
    const shape = (name: PaletteName) => ({
      root: Object.keys(palettes[name].root),
      surfaces: Object.entries(palettes[name].surfaces).map(([surface, roles]) => [surface, Object.keys(roles)]),
    });
    expect(names).toEqual(["blue-limestone", "slate-chalk"]);
    expect(shape("slate-chalk")).toEqual(shape("blue-limestone"));
  });

  it.each(approvedPairs)("$name $pair passes contrast", ({ bg, text, muted, accent }) => {
    // Normal text needs 4.5:1. The accent is also the focus ring, which needs 3:1.
    expect(contrast(text, bg)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(muted, bg)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(accent, bg)).toBeGreaterThanOrEqual(4.5);
    // Muted text steps back from the text color only where contrast leaves room.
    expect(contrast(muted, bg)).toBeLessThanOrEqual(contrast(text, bg));
  });

  it("defaults to Blue & Limestone with no attribute set", () => {
    const css = paletteCss();
    expect(DEFAULT_PALETTE).toBe("blue-limestone");
    expect(css.startsWith(":root{")).toBe(true);
    expect(css).toContain(`[data-surface="panel"]{--surface-bg:${colors.slate}`);
    expect(css).toContain(`:root[data-palette="slate-chalk"] [data-surface="panel"]{--surface-bg:${colors.blue}`);
  });

  it("carries a change to a named color through to the stylesheet", () => {
    const changed = paletteCss(createPalettes({ ...colors, slate: "#101820" }));
    expect(changed).toContain('[data-surface="panel"]{--surface-bg:#101820');
    expect(changed).not.toContain(colors.slate);
  });

  it("defines every palette and surface property the site uses", () => {
    const defined = new Set(
      [...paletteCss().matchAll(/(--(?:surface|palette)-[\w-]+):/g)].map((match) => match[1]),
    );
    const used = ["app", "components"].flatMap((root) =>
      readdirSync(join(process.cwd(), root), { recursive: true, encoding: "utf8" })
        .filter((file) => /\.(?:css|tsx?)$/.test(file) && !file.startsWith("_palette"))
        .flatMap((file) => [
          ...readFileSync(join(process.cwd(), root, file), "utf8").matchAll(/var\((--(?:surface|palette)-[\w-]+)/g),
        ])
        .map((match) => match[1]),
    );
    expect(used.length).toBeGreaterThan(0);
    expect(used.filter((property) => !defined.has(property))).toEqual([]);
  });
});
