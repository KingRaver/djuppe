// Browser setup shared by render.mjs and live.mjs.
// playwright-core is not a project dependency. Point PLAYWRIGHT_CORE at an installed copy's
// index.mjs, or install it so the bare specifier resolves. See README.md.
export const { chromium } = await import(process.env.PLAYWRIGHT_CORE || "playwright-core");
export const CHROME = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
export const BASE = (process.env.BASE_URL || "https://djuppe.art").replace(/\/$/, "");
export const GPU_ARGS = ["--enable-gpu", "--use-angle=metal", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"];
export const OUT = new URL("./out/", import.meta.url).pathname;

// The ribbon on a transparent ground: the stand-in for the A16 still.
export async function captureStill(browser, width, height, path) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
  await page.addStyleTag({ content: "html,body,.site-shell,.hero{background:transparent !important} .site-shell::before,.hero::after,.hero-ribbon::before,.hero-grain,.hero-content,.hero-static,.nav{visibility:hidden !important}" });
  await page.waitForFunction(() => document.querySelector(".hero-static")?.dataset.dimmed === "true", null, { timeout: 30000 });
  await page.waitForTimeout(900);
  // The R4 wrapper keeps the still in the same full-height frame as the lowered canvas.
  await page.locator(".hero-ribbon,.hero-scene").first().screenshot({ path, omitBackground: true });
  await page.close();
}
