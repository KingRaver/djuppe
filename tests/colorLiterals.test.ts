import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { exceptions, pending } from "./colorAllowlist";
import { findColorLiterals } from "./findColorLiterals";

const PALETTE_SOURCE = "app/_palette/palette.ts";
// Not part of the site. Every other folder is scanned, including ones added later.
const SKIPPED = new Set([
  ".git", ".next", ".vercel", "assets", "audits", "coverage", "node_modules", "out", "plans", "public", "research",
  "scripts", "tests",
]);
const SOURCE = /\.(?:[cm]?[jt]sx?|css|svg)$/;

function sourceFiles(dir = ""): string[] {
  return readdirSync(join(process.cwd(), dir), { withFileTypes: true }).flatMap((entry) => {
    const path = dir ? `${dir}/${entry.name}` : entry.name;
    if (entry.isDirectory()) return !dir && SKIPPED.has(entry.name) ? [] : sourceFiles(path);
    return SOURCE.test(entry.name) && path !== PALETTE_SOURCE ? [path] : [];
  });
}

const found = new Map(
  sourceFiles().map((file) => [file, findColorLiterals(readFileSync(join(process.cwd(), file), "utf8"), file)]),
);

describe("color literals stay in the palette source (A12)", () => {
  it("finds no literal outside the palette source and its allowlist", () => {
    const problems: string[] = [];
    for (const [file, literals] of found) {
      const rest = [...literals];
      for (const { literal, count } of exceptions.filter((entry) => entry.file === file)) {
        for (let i = 0; i < count; i++) {
          const index = rest.findIndex((item) => item.literal === literal);
          if (index >= 0) rest.splice(index, 1);
        }
      }
      const allowed = pending[file]?.count ?? 0;
      if (rest.length !== allowed) {
        const list = rest.map(({ literal, line }) => `    ${line}: ${literal}`).join("\n");
        problems.push(`${file}: ${rest.length} color literals, ${allowed} allowed\n${list}`);
      }
    }
    expect(problems.join("\n"), "Use a palette role, or update tests/colorAllowlist.ts").toBe("");
  });

  it("keeps no stale allowlist entry", () => {
    for (const { file, literal, count } of exceptions) {
      const matches = (found.get(file) ?? []).filter((item) => item.literal === literal);
      expect(matches.length, `${file}: ${literal}`).toBeGreaterThanOrEqual(count);
    }
    expect(Object.keys(pending).filter((file) => !found.has(file))).toEqual([]);
  });

  it.each([
    ["a.css", "a { color: #fff; }"],
    ["a.css", "a { background: linear-gradient(transparent, rgb(0 0 0 / 5%)); }"],
    ["a.css", "a { filter: drop-shadow(0 4px 8px black) }"],
    ["a.css", "a { background: url(\"data:image/svg+xml,%3Crect fill='%23fff'/%3E\"); }"],
    ["a.tsx", '<a className="bg-white" />'],
    ["a.tsx", '<a className="border-white/40" />'],
    ["a.tsx", '<stop stopColor="rebeccapurple" />'],
    ["a.tsx", 'const style = { border: "1px solid red" };'],
    ["a.tsx", "const background = `linear-gradient(${angle}deg, hsl(0 0% 0%), transparent)`;"],
    ["a.ts", "new Color(0xff8800);"],
    ["a.ts", "vec3 c = vec3(0.4, 0.3, 0.2);"],
    ["a.ts", "vec3 c = srgbToLinear(vec3(1.0, 0.0, 0.0));"],
  ])("catches the literal in %s: %s", (file, source) => {
    expect(findColorLiterals(source, file)).toHaveLength(1);
  });

  it.each([
    ["a.css", "/* a white ring, #fff */ a { white-space: nowrap; color: var(--white); }"],
    ["a.css", "a:hover { color: currentColor; background: transparent; outline-color: CanvasText; }"],
    ["a.css", "a { background: color-mix(in srgb, var(--surface-bg) 80%, transparent); }"],
    ["a.tsx", '<a href="#main-content">Red, white and clear &#8599;</a>'],
    ["a.tsx", '<use href="#relief-letters" fill="url(#relief-face)" />'],
    ["a.ts", 'photo("23", "Red", portrait); // was #fff'],
    ["a.ts", "p + vec3(0.0, 0.0, 1.0) + vec3(5.2, 1.3, 2.8);"],
  ])("leaves %s alone: %s", (file, source) => {
    expect(findColorLiterals(source, file)).toEqual([]);
  });
});
