// Browser setup shared by render.mjs and live.mjs.
// playwright-core is not a project dependency. Point PLAYWRIGHT_CORE at an installed copy's
// index.mjs, or install it so the bare specifier resolves. See README.md.
export const { chromium } = await import(process.env.PLAYWRIGHT_CORE || "playwright-core");
export const CHROME = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
export const BASE = (process.env.BASE_URL || "https://djuppe.art").replace(/\/$/, "");
export const GPU_ARGS = ["--enable-gpu", "--use-angle=metal", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"];
export const OUT = new URL("./out/", import.meta.url).pathname;
