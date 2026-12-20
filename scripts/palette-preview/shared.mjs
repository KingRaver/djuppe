// Browser setup and route list shared by the preview and verification scripts.
// playwright-core is not a project dependency. Point PLAYWRIGHT_CORE at an installed copy's
// index.mjs, or install it so the bare specifier resolves. See README.md.
import { readFileSync, readdirSync } from "node:fs";

export const { chromium, webkit } = await import(process.env.PLAYWRIGHT_CORE || "playwright-core");
export const CHROME = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
export const BASE = (process.env.BASE_URL || "https://djuppe.art").replace(/\/$/, "");
export const GPU_ARGS = ["--enable-gpu", "--use-angle=metal", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"];
export const OUT = new URL("./out/", import.meta.url).pathname;

// Routes come from the build's sitemap, reconciled with the slugs in the work registry, so a
// newly published work enters both palettes' checks without being listed here.
export async function siteRoutes() {
  const sitemap = await (await fetch(BASE + "/sitemap.xml")).text();
  const published = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  const dataDir = new URL("../../data/", import.meta.url);
  const registry = new Set(readdirSync(dataDir).flatMap((f) =>
    [...readFileSync(new URL(f, dataDir), "utf8").matchAll(/^\s*slug:\s*"([^"]+)"/gm)].map((m) => `/work/${m[1]}`)));
  const mismatch = [
    ...[...registry].filter((p) => !published.includes(p)).map((p) => `${p} is in the registry but not the sitemap`),
    ...published.filter((p) => p !== "/" && !registry.has(p)).map((p) => `${p} is in the sitemap but not the registry`),
  ];
  return { published, mismatch };
}
