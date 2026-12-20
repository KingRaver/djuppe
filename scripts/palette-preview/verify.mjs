// The parts of the plan's matrix that captures can't show: each surface's computed color against
// the role map, the default and saved choice through the real switch, and the advertised share
// images and icons. Reads the deployed site unless BASE_URL says otherwise.
//   PLAYWRIGHT_CORE=... node scripts/palette-preview/verify.mjs
// Filters: ONLY=colors,choice,assets  ENGINE=webkit
import { createPalettes } from "../../app/_palette/palette.ts";
import { BASE, CHROME, GPU_ARGS, chromium, siteRoutes, webkit } from "./shared.mjs";

const SITE = "https://djuppe.art";
const palettes = createPalettes();
const [DEFAULT, OTHER] = ["blue-limestone", "slate-chalk"];
const engine = process.env.ENGINE === "webkit" ? "webkit" : "chromium";
const only = (process.env.ONLY || "colors,choice,assets").split(",");
const { published, mismatch } = await siteRoutes();
const INVALID = "/work/does-not-exist";
const ROUTES = [...published, INVALID];

let passed = 0;
const failed = [...mismatch];
const check = (ok, label) => (ok ? passed++ : failed.push(label));

// The approved role map (plans/PALETTE_ROLLOUT.md): where each element is, and its pair.
// "about" is the Slate pair of each palette (A20). Unmatched elements are reported.
const ROLES = [
  ["body", "hero"],
  [".skip-link", "gallery"],
  [".hero", "hero"],
  [".works", "gallery"],
  [".measured-copy", "panel"],
  [".material-section", "panel"],
  [".process-section", "process"],
  [".about-section", "about"],
  [".capabilities-section", "gallery"],
  [".contact-section", "contact"],
  [".mobile-menu", "gallery"],
  [".not-found", "hero"],
  [".project-page", "gallery"],
  [".project-next", "panel"],
  [".project-page-footer", "panel"],
  ['[class*="page-module"][class*="__featuredPage"]', "panel"],
  ['article[data-layout="wide"]', "gallery"],
  ['article[data-layout="landscape"], article[data-layout="portrait"]', "panel"],
  ['[class*="ProjectGallery-module"][class*="__gallery"]', "gallery"],
  ['[class*="ProjectGallery-module"] > header, [class*="ProjectGallery-module"] > footer', "panel"],
  ["#workbench, #stands, #objects, section:has(> * #workbench-title)", "panel"],
  ['[class*="Flowers-module"], [class*="WorkshopAndFabrication-module"], [class*="SteelAndStone-module"]', "panel"],
  ["dialog", "panel"],
];
const pairOf = (palette, surface) =>
  palettes[palette].pairs[surface === "about" ? (palette === DEFAULT ? "panel" : "hero") : surface];
const rgb = (hex) => `rgb(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ")})`;

async function open(browser, path, { saved, init, width = 1440, ...options } = {}) {
  const context = await browser.newContext({ viewport: { width, height: width < 900 ? 844 : 900 }, ...options });
  // Seed once, so a later switch is what a reload finds.
  if (saved !== undefined) await context.addInitScript((value) => {
    if (sessionStorage.getItem("seeded")) return;
    sessionStorage.setItem("seeded", "1");
    localStorage.setItem("djuppe-palette", value);
  }, saved);
  if (init) await context.addInitScript(init);
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    // The invalid slug's own 404 response is the one expected console error.
    if (message.type() === "error" && !(path === INVALID && /404/.test(message.text()))) errors.push(message.text());
  });
  const response = await page.goto(BASE + path, { waitUntil: "networkidle" });
  return { context, page, errors, response };
}

const state = (page) => page.evaluate(() => ({
  palette: document.documentElement.dataset.palette,
  stored: (() => { try { return localStorage.getItem("djuppe-palette"); } catch { return "blocked"; } })(),
  theme: [...new Set([...document.querySelectorAll('meta[name="theme-color"]')].map((m) => m.content))].join(),
  y: Math.round(scrollY),
  path: location.pathname,
}));
const shows = async (page, palette, label) => {
  const now = await state(page);
  check(now.palette === palette && now.theme === palettes[palette].themeColor,
    `${label}: expected ${palette}, got ${now.palette} with toolbar ${now.theme}`);
};

async function colors(browser) {
  for (const palette of [DEFAULT, OTHER]) {
    for (const width of [1440, 390]) {
      for (const route of ROUTES) {
        const label = `${route} ${palette} @${width}`;
        const { context, page, errors } = await open(browser, route, { width, saved: palette });
        await shows(page, palette, label);
        const found = await page.evaluate((roles) => [...document.querySelectorAll("[data-surface]:not(.nav)")].map((el) => {
          const expected = roles.find(([selector]) => el.matches(selector))?.[1];
          const style = getComputedStyle(el);
          return { name: el.tagName.toLowerCase() + "." + (el.getAttribute("class") || "").split(" ")[0],
            surface: el.dataset.surface, expected, bg: style.backgroundColor, color: style.color };
        }), ROLES);
        for (const el of found) {
          const { bg, text } = pairOf(palette, el.expected ?? el.surface);
          check(el.expected === el.surface, `${label} ${el.name}: surface ${el.surface}, role map says ${el.expected}`);
          check(el.bg === rgb(bg) && el.color === rgb(text),
            `${label} ${el.name}: ${el.bg} / ${el.color}, expected ${rgb(bg)} / ${rgb(text)}`);
        }
        // The header takes the pair of whatever is under it once the page scrolls (A26).
        if (await page.locator("header.nav").count()) {
          const stops = route === "/" ? ["#work", ".works", ".material-section", "#process", "#about",
            ".capabilities-section", "#contact"] : [null];
          for (const stop of stops) {
            await page.evaluate((selector) => {
              const el = selector && document.querySelector(selector);
              window.scrollTo({ top: el ? el.getBoundingClientRect().top + scrollY + 2 : 400, behavior: "instant" });
            }, stop);
            await page.waitForTimeout(800);
            const header = await page.evaluate(() => {
              const bar = document.querySelector("header.nav");
              const under = document.elementsFromPoint(innerWidth / 2, bar.offsetHeight / 2)
                .find((el) => !bar.contains(el))?.closest("[data-surface]");
              return { surface: bar.dataset.surface, under: under?.dataset.surface, bg: getComputedStyle(bar).backgroundColor, y: scrollY };
            });
            // A page too short to scroll keeps the see-through header.
            const fill = header.y > 0 ? rgb(pairOf(palette, header.surface).bg) : "rgba(0, 0, 0, 0)";
            check(header.surface === header.under && header.bg === fill,
              `${label} header over ${stop ?? "page"}: ${header.surface} ${header.bg}, under it ${header.under}`);
          }
        }
        check(!errors.length, `${label} console: ${errors.join(" | ")}`);
        await context.close();
      }
    }
    console.log(`colors ${palette} done`);
  }
}

const visibleSwatch = (page, palette) => page.locator(`.palette-switch button[data-name="${palette}"]:visible`).first();

// On the phone homepage and project pages the swatches sit in the header or the menu.
async function reachSwitch(page, palette) {
  if (!(await visibleSwatch(page, palette).count())) {
    await page.locator(".menu-toggle").click();
    await page.waitForTimeout(900);
  }
  return visibleSwatch(page, palette);
}

async function choice(browser) {
  for (const colorScheme of ["light", "dark"]) {
    const { context, page } = await open(browser, "/", { colorScheme });
    await shows(page, DEFAULT, `first visit, ${colorScheme} system`);
    check((await state(page)).stored === null, `first visit, ${colorScheme}: something was stored`);
    await context.close();
  }
  for (const saved of ["neon", "toString", ""]) {
    const { context, page } = await open(browser, "/", { saved });
    await shows(page, DEFAULT, `invalid saved value "${saved}"`);
    await context.close();
  }
  {
    const { context, page, errors } = await open(browser, "/", { init: () => {
      Object.defineProperty(window, "localStorage", { get() { throw new Error("blocked"); } });
    } });
    await shows(page, DEFAULT, "blocked storage");
    await visibleSwatch(page, OTHER).click();
    await page.waitForTimeout(700);
    await shows(page, OTHER, "blocked storage, switched");
    check(!errors.length, `blocked storage console: ${errors.join(" | ")}`);
    await context.close();
  }
  // Restored before first paint: the site's script bundles never arrive.
  for (const route of published) {
    const context = await browser.newContext();
    await context.addInitScript(() => localStorage.setItem("djuppe-palette", "slate-chalk"));
    const page = await context.newPage();
    await page.route("**/_next/static/**/*.js*", (r) => r.abort());
    await page.goto(BASE + route, { waitUntil: "load" });
    await shows(page, OTHER, `${route} before React`);
    await context.close();
  }

  for (const width of [1440, 390]) {
    for (const route of ROUTES) {
      for (const input of width < 900 ? ["keyboard", "touch"] : ["keyboard", "mouse"]) {
        const label = `${route} @${width} ${input}`;
        const { context, page, errors } = await open(browser, route, { width, hasTouch: input === "touch" });
        try {
          for (const palette of [OTHER, DEFAULT]) {
            const swatch = await reachSwitch(page, palette);
            const before = await state(page);
            if (input === "keyboard") {
              await swatch.focus();
              await page.keyboard.press(palette === OTHER ? "Enter" : "Space");
            } else await swatch[input === "touch" ? "tap" : "click"]();
            await page.waitForTimeout(700);
            const after = await state(page);
            await shows(page, palette, `${label} switch`);
            check(after.stored === palette, `${label}: stored ${after.stored}, not ${palette}`);
            check(after.path === before.path && after.y === before.y, `${label}: moved ${before.path} ${before.y} → ${after.path} ${after.y}`);
            check((await swatch.getAttribute("aria-pressed")) === "true", `${label}: ${palette} swatch not marked`);
            if (input === "keyboard") check(await swatch.evaluate((el) => el === document.activeElement), `${label}: focus left the swatch`);
          }
          await (await reachSwitch(page, OTHER)).click();
          await page.waitForTimeout(700);
          await page.reload({ waitUntil: "networkidle" });
          await shows(page, OTHER, `${label} reload`);
          check(!errors.length, `${label} console: ${errors.join(" | ")}`);
        } catch (error) {
          failed.push(`${label}: ${error.message.split("\n")[0]}`);
        }
        await context.close();
      }
    }
    console.log(`switching @${width} done`);
  }

  // Client navigation, back and forward keep the choice.
  for (const route of published.filter((r) => r !== "/")) {
    const { context, page, errors } = await open(browser, "/", { saved: OTHER });
    await page.evaluate(() => { window.sameDocument = true; });
    await page.locator(`a[href="${route}"]`).first().click();
    await page.waitForURL(BASE + route);
    await page.waitForTimeout(600);
    check(await page.evaluate(() => window.sameDocument === true), `${route}: full load, not client navigation`);
    await shows(page, OTHER, `${route} client navigation`);
    await page.goBack({ waitUntil: "networkidle" });
    await shows(page, OTHER, `${route} back`);
    await page.goForward({ waitUntil: "networkidle" });
    await shows(page, OTHER, `${route} forward`);
    check(!errors.length, `${route} navigation console: ${errors.join(" | ")}`);
    await context.close();
  }
  {
    const { context, page } = await open(browser, INVALID, { saved: OTHER });
    await page.locator(".not-found a").click();
    await page.waitForURL(BASE + "/");
    await shows(page, OTHER, "404 return link");
    await context.close();
  }
  console.log("saved choice done");
}

const pngSize = (body) => `${body.readUInt32BE(16)}x${body.readUInt32BE(20)}`;
// Advertised URLs name the public site; a local build serves them from BASE.
const local = (url) => BASE + new URL(url, SITE).pathname + new URL(url, SITE).search;

async function image(url, size, label, budget) {
  const response = await fetch(local(url));
  const body = Buffer.from(await response.arrayBuffer());
  const png = response.ok && response.headers.get("content-type")?.startsWith("image/png");
  check(png, `${label}: ${response.status} ${response.headers.get("content-type")}`);
  if (!png) return;
  check(pngSize(body) === size, `${label}: ${pngSize(body)}, expected ${size}`);
  if (budget) check(body.length <= budget, `${label}: ${body.length} bytes over ${budget}`);
  console.log(`  ${label}: ${pngSize(body)}, ${Math.round(body.length / 1000)} KB`);
}

async function assets() {
  const meta = (html, key) => html.match(new RegExp(`<meta (?:property|name)="${key}" content="([^"]*)"`))?.[1]?.replaceAll("&amp;", "&");
  for (const route of ROUTES) {
    const response = await fetch(BASE + route);
    const html = await response.text();
    const invalid = route === INVALID;
    check(response.status === (invalid ? 404 : 200), `${route}: ${response.status}`);
    const card = invalid || route === "/" ? "/opengraph-image" : `${route}/opengraph-image`;
    if (!invalid) {
      const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
      check(canonical === SITE + (route === "/" ? "" : route), `${route}: canonical ${canonical}`);
    }
    for (const key of ["og:image", "twitter:image"]) {
      const url = meta(html, key);
      check(url && url.startsWith(SITE) && new URL(url).pathname === card, `${route}: ${key} ${url}`);
    }
    if (!invalid && meta(html, "og:image")) await image(meta(html, "og:image"), "1200x630", `${route} card`, 600_000);
    const theme = html.match(/<meta name="theme-color" content="([^"]*)"/)?.[1];
    if (!invalid) check(theme === palettes[DEFAULT].themeColor, `${route}: initial theme-color ${theme}`);
  }
  const manifest = await (await fetch(BASE + "/manifest.webmanifest")).json();
  check(manifest.theme_color === palettes[DEFAULT].themeColor && manifest.background_color === palettes[DEFAULT].themeColor,
    `manifest colors ${manifest.theme_color} / ${manifest.background_color}`);
  for (const icon of manifest.icons) await image(icon.src, icon.sizes, `icon ${icon.src}`);
  const html = await (await fetch(BASE + "/")).text();
  const touch = html.match(/<link rel="apple-touch-icon" href="([^"]*)"/)?.[1];
  check(Boolean(touch), "no apple-touch-icon link");
  if (touch) await image(touch, "180x180", "apple-touch icon");
  const robots = await (await fetch(BASE + "/robots.txt")).text();
  check(robots.includes(`Sitemap: ${SITE}/sitemap.xml`), "robots.txt does not name the sitemap");
}

if (only.some((name) => name !== "assets")) {
  const browser = engine === "webkit"
    ? await webkit.launch()
    : await chromium.launch({ executablePath: CHROME, args: GPU_ARGS });
  console.log(`${engine} ${browser.version()} against ${BASE}`);
  if (only.includes("colors")) await colors(browser);
  if (only.includes("choice")) await choice(browser);
  await browser.close();
}
if (only.includes("assets")) await assets();

console.log(`${passed} checks passed, ${failed.length} failed`);
if (failed.length) { console.log(failed.join("\n")); process.exitCode = 1; }
