// Captures every route and state in the plan's verification matrix in both palettes, checks
// text contrast, and writes out/index.html to compare them. Nothing here changes the site:
// the overrides exist only inside the headless browser.
//   BASE_URL=http://localhost:3000 PLAYWRIGHT_CORE=... node scripts/palette-preview/render.mjs
// Filters: ROUTES=/,/work/flowers  WIDTHS=1440,390,320  PALETTES=bl,sc (add "today" for a baseline).
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { PALETTES, PALETTE_NAMES, css, followHeader } from "./map.mjs";
import { BASE, CHROME, GPU_ARGS, OUT, captureStill, chromium } from "./shared.mjs";

const list = (name, fallback) => (process.env[name] ? process.env[name].split(",") : fallback);
const WIDTHS = { 1440: 900, 390: 844, 320: 700 };
const widths = list("WIDTHS", ["1440", "390", "320"]).map(Number);
const palettes = list("PALETTES", ["bl", "sc"]);
const LABEL = { today: "Today's site", ...PALETTES };

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

// Routes come from the build's sitemap, reconciled with the slugs in the work registry.
const sitemap = await (await fetch(BASE + "/sitemap.xml")).text();
const published = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const dataDir = new URL("../../data/", import.meta.url);
const registry = new Set(readdirSync(dataDir).flatMap((f) =>
  [...readFileSync(new URL(f, dataDir), "utf8").matchAll(/^\s*slug:\s*"([^"]+)"/gm)].map((m) => `/work/${m[1]}`)));
const mismatch = [
  ...[...registry].filter((p) => !published.includes(p)).map((p) => `${p} is in the registry but not the sitemap`),
  ...published.filter((p) => p !== "/" && !registry.has(p)).map((p) => `${p} is in the sitemap but not the registry`),
];
const ROUTES = list("ROUTES", [...published, "/work/does-not-exist"]);

const shots = [];
const failures = new Map();
const errors = [...mismatch];
const links = [];

// Runs in the page: text that misses 4.5:1 (3:1 when large) against the color behind it.
function audit() {
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const rgba = (value) => {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = value;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    return [r, g, b, a / 255];
  };
  const over = (top, under) => [0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3])).concat(1);
  const lum = (c) => {
    const [r, g, b] = c.slice(0, 3).map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const hex = (c) => "#" + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
  const found = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const el = node.parentElement;
    const text = node.textContent.trim();
    // The header has no ground of its own and its treatment is R4, so it is judged by eye.
    if (!text || el.closest("script,style,svg,.sr-only,.nav")) continue;
    // Text set over a photograph is judged by eye from the captures.
    if (el.closest(".portrait-label,.media-mark,.media-datum")) continue;
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const box = el.getBoundingClientRect();
    if (box.width < 2 || box.height < 2 || box.bottom + scrollY < 0) continue;
    const style = getComputedStyle(el);
    const color = rgba(style.color);
    if (color[3] === 0) continue;
    const layers = [];
    let art = Boolean(el.closest(".hero,.material-section,.contact-section"));
    // The contact link fills from a pseudo-element on hover and focus.
    const filled = el.closest(".contact-link:is(:hover,:focus-visible)");
    if (filled) layers.push(rgba(getComputedStyle(filled, "::before").backgroundColor));
    for (let a = el; a && !filled; a = a.parentElement) {
      const s = getComputedStyle(a);
      const bg = rgba(s.backgroundColor);
      if (bg[3] > 0) layers.push(bg);
      if (bg[3] === 1) break;
      if (s.backgroundImage !== "none") art = true;
    }
    const ground = layers.reverse().reduce((under, top) => over(top, under), [0, 0, 0, 1]);
    const ink = over(color, ground);
    const [hi, lo] = [lum(ink), lum(ground)].sort((a, b) => b - a);
    const ratio = (hi + 0.05) / (lo + 0.05);
    const size = parseFloat(style.fontSize);
    const need = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700) ? 3 : 4.5;
    if (ratio >= need) continue;
    const owner = el.closest("[class]");
    const where = `${el.tagName.toLowerCase()} in .${(owner?.getAttribute("class") || "").split(" ")[0].replace(/-module__[\w-]+?__/, " ")}`;
    found.push({ where, text: text.slice(0, 48), fg: hex(ink), bg: hex(ground), ratio: Math.round(ratio * 100) / 100, need, art });
  }
  return found;
}

const slug = (path) => (path === "/" ? "home" : path.split("/").pop());
const settle = (page, ms = 700) => page.waitForTimeout(ms);
const jumpTo = (page, selector, offset = 0) => page.evaluate(([s, o]) => {
  const el = document.querySelector(s);
  window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + o, behavior: "instant" });
}, [selector, offset]);

async function load(browser, path, palette, width, options = {}) {
  const context = await browser.newContext({ viewport: { width, height: WIDTHS[width] }, ...options.context });
  if (options.init) await context.addInitScript(options.init);
  const page = await context.newPage();
  await page.goto(BASE + path, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "html,body{scroll-behavior:auto !important}" });
  if (palette !== "today") {
    // Surfaces already on palette roles switch by the attribute; the rest by the overrides.
    await page.evaluate((name) => { document.documentElement.dataset.palette = name; }, PALETTE_NAMES[palette]);
    await page.addStyleTag({ content: css(palette) });
  }
  await page.evaluate(() => document.fonts.ready);
  // Walk the page once so reveals run and lazy photographs load.
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y <= height; y += WIDTHS[width]) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
    await page.waitForTimeout(90);
  }
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.addStyleTag({ content: '[style*="opacity: 0;"]{opacity:1 !important;transform:none !important}' });
  await settle(page, 900);
  return { context, page };
}

async function record(page, { scene, route, palette, width, full = false }) {
  if (palette !== "today") await page.evaluate(followHeader);
  await settle(page, 450); // let the header's color and any hover transition finish
  const files = [];
  const stem = `${slug(route)}--${scene}--${width}--${palette}`;
  if (full) {
    // In slices: Chrome repeats content past its 16384px texture limit, and Playwright's
    // fullPage mode resizes the viewport, which would stretch every 100svh section.
    const session = await page.context().newCDPSession(page);
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0, i = 0; y < height; y += 6000, i++) {
      const { data } = await session.send("Page.captureScreenshot", {
        format: "jpeg", quality: 82, captureBeyondViewport: true,
        clip: { x: 0, y, width, height: Math.min(6000, height - y), scale: 1 },
      });
      files.push(`${stem}--${i}.jpg`);
      writeFileSync(OUT + files.at(-1), Buffer.from(data, "base64"));
    }
  } else {
    files.push(`${stem}.jpg`);
    await page.screenshot({ path: OUT + files[0], type: "jpeg", quality: 82 });
  }
  shots.push({ route, scene, palette, width, files });
  if (palette === "today") return;
  for (const f of await page.evaluate(audit)) {
    const key = [palette, f.where, f.fg, f.bg].join("|");
    const seen = failures.get(key) || { ...f, palette, scenes: new Set() };
    seen.ratio = Math.min(seen.ratio, f.ratio);
    seen.scenes.add(`${slug(route)}/${scene}@${width}`);
    failures.set(key, seen);
  }
}

async function states(page, route, palette, width, template) {
  const shoot = (scene) => record(page, { scene, route, palette, width });
  const step = async (scene, action) => {
    try {
      await action();
      await settle(page);
      await shoot(scene);
    } catch (error) {
      errors.push(`${route} ${scene} @${width} ${palette}: ${error.message.split("\n")[0]}`);
    }
  };
  const hover = (scene, selector) => step(scene, () => page.locator(selector).first().hover());
  // Tab first so Chrome treats the focus that follows as keyboard focus.
  const focus = (scene, selector) => step(scene, async () => {
    await page.keyboard.press("Tab");
    await page.locator(selector).first().focus();
  });
  const desktop = width === 1440;
  const closeViewer = async () => {
    await page.keyboard.press("Escape");
    if (await page.locator("dialog[open]").count()) errors.push(`${route} @${width} ${palette}: Escape did not close the viewer`);
  };

  if (template === "home") {
    if (width < 900) {
      await step("mobile-menu", async () => {
        await page.locator(".menu-toggle").click();
        await settle(page, 1000);
      });
      await focus("mobile-menu-focus", ".mobile-menu a");
      await page.keyboard.press("Escape");
      await settle(page, 900);
    }
    if (width === 320) return;
    for (const [name, selector] of [["work", "#work"], ["archive", ".works"], ["material", ".material-section"],
      ["process", "#process"], ["about", "#about"], ["capabilities", ".capabilities-section"], ["contact", "#contact"]]) {
      await step(`header-over-${name}`, () => jumpTo(page, selector, 2));
    }
    for (let i = 0; i < 8; i++) {
      await step(`material-stage-${i + 1}`, async () => {
        const stage = page.locator(".material-stage").nth(i);
        await stage.evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - innerHeight * 0.55, behavior: "instant" }));
        await stage.hover();
      });
    }
    await step("process-active", async () => {
      await jumpTo(page, ".process-drawing", -90);
      await page.locator(".process-step").nth(3).hover();
      await settle(page, 2200); // the curve takes its time to draw
    });
    if (desktop) {
      await hover("hover-register", ".works-index-list a");
      await hover("hover-capability", ".capability-item");
      await hover("hover-contact", ".contact-link");
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await hover("hover-enter", ".hero-enter");
      await hover("hover-nav", ".nav-links a");
    }
    await focus("focus-register", ".works-index-list a");
    await focus("focus-contact", ".contact-link");
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await focus("focus-enter", ".hero-enter");
    if (desktop) await focus("focus-nav", ".nav-links a");
    await focus("focus-skip-link", 'a[href="#main-content"]');
    return;
  }
  if (width === 320) return;

  if (template === "gallery") {
    await focus("focus-frame", '[class*="ProjectGallery-module"][class*="__frame"]');
    if (desktop) {
      await hover("hover-caption", '[class*="ProjectGallery-module"][class*="__frame"]');
      await hover("hover-section-link", '[class*="ProjectGallery-module"][class*="__gallery"] nav a');
    }
    await step("viewer", async () => {
      await page.locator('[class*="ProjectGallery-module"][class*="__frame"]').first().click();
      await settle(page, 1200);
    });
    await step("viewer-next-focus", async () => {
      await page.keyboard.press("ArrowRight");
      await page.keyboard.press("Tab");
      await settle(page, 1200);
    });
    // Step the whole set: it has to come back round to the first photograph.
    const position = page.locator('[class*="ProjectGallery-module"][class*="__position"]');
    const [at, total] = (await position.innerText()).split("/").map(Number);
    for (let i = at; i <= total; i++) await page.keyboard.press("ArrowRight");
    const end = await position.innerText();
    if (end !== `1 / ${total}`) errors.push(`${route} @${width} ${palette}: stepping ${total} photographs ended at ${end}`);
    await closeViewer();
    await step("section-anchor", () => page.locator('[class*="ProjectGallery-module"][class*="__gallery"] nav a').last().click());
  } else if (template === "featured") {
    await focus("focus-view-frame", '[class*="GalleryFrame-module"][class*="__caption"] a');
    await step("viewer", async () => {
      await page.locator('[class*="GalleryFrame-module"][class*="__caption"] a').first().click();
      await settle(page, 1500);
    });
    await closeViewer();
  } else if (template === "editorial") {
    await focus("focus-back", ".project-back");
    if (desktop) {
      await step("hover-next", async () => {
        await jumpTo(page, ".project-next", -200);
        await page.locator(".project-next").hover();
      });
    }
    if (route === "/work/quinta-mira-rio") {
      // No published work lacks a photograph, so one is removed here to show the stand-in art.
      await step("placeholder-art", async () => {
        await page.evaluate(() => {
          const media = document.querySelector(".project-lead-media .project-media");
          media.classList.remove("is-photographic");
          media.querySelector("img").style.display = "none";
        });
        await jumpTo(page, ".project-lead-media", -80);
      });
    }
  } else if (template === "404") {
    await focus("focus-return", ".not-found a");
  }
}

async function routeJob(browser, route, palette, width) {
  const { context, page } = await load(browser, route, palette, width);
  try {
    const template = await page.evaluate(() => {
      if (location.pathname === "/") return "home";
      if (document.querySelector('[class*="ProjectGallery-module"][class*="__gallery"]')) return "gallery";
      if (document.querySelector('[class*="page-module"][class*="__featuredPage"]')) return "featured";
      return document.querySelector(".project-page") ? "editorial" : "404";
    });
    await record(page, { scene: "page", route, palette, width, full: true });
    await states(page, route, palette, width, template);
  } finally {
    await context.close();
  }
}

// Reduced motion and no-WebGL: the site still shows the flat drawing (retired by A17), so the
// preview lays the still over the hero in its place.
async function stillJob(browser, palette, width, still, scene, options) {
  const { context, page } = await load(browser, "/", palette, width, options);
  try {
    const data = readFileSync(still).toString("base64");
    await page.addStyleTag({ content: `.hero-static{visibility:hidden !important}.hero::before{content:"";position:absolute;z-index:1;inset:0;background:url(data:image/png;base64,${data}) center/cover no-repeat;pointer-events:none}` });
    await record(page, { scene, route: "/", palette, width });
  } finally {
    await context.close();
  }
}

// Without JavaScript the photograph links must still open the image itself.
async function directLinks(browser) {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const route of ROUTES.filter((r) => r.startsWith("/work/"))) {
    await page.goto(BASE + route);
    const hrefs = await page.locator('a[href^="/images/"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    if (!hrefs.length) continue;
    let ok = 0;
    for (const href of hrefs) {
      const response = await context.request.get(BASE + href);
      if (response.ok() && response.headers()["content-type"]?.startsWith("image/")) ok++;
      else errors.push(`${route}: ${href} returned ${response.status()}`);
    }
    await page.locator('a[href^="/images/"]').first().click();
    await page.waitForURL("**/images/**");
    links.push(`${route}: ${ok}/${hrefs.length} image links load; the first opens the image without JavaScript`);
  }
  await context.close();
}

const browser = await chromium.launch({ executablePath: CHROME, args: GPU_ARGS });
const jobs = [];
for (const width of widths) {
  for (const palette of palettes) {
    for (const route of ROUTES) jobs.push({ name: `${route} ${palette} ${width}`, run: () => routeJob(browser, route, palette, width) });
  }
}
if (ROUTES.includes("/")) {
  for (const width of widths.filter((w) => w !== 320)) {
    const still = `${OUT}ribbon-still-${width}.png`;
    await captureStill(browser, width, WIDTHS[width], still);
    for (const palette of palettes.filter((p) => p !== "today")) {
      jobs.push({ name: `reduced motion ${palette} ${width}`, run: () => stillJob(browser, palette, width, still, "hero-reduced-motion", { context: { reducedMotion: "reduce" } }) });
      jobs.push({ name: `no WebGL ${palette} ${width}`, run: () => stillJob(browser, palette, width, still, "hero-no-webgl", { init: () => {
        const real = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type, ...rest) { return /webgl/.test(type) ? null : real.call(this, type, ...rest); };
      } }) });
    }
  }
}
jobs.push({ name: "direct image links", run: () => directLinks(browser) });

// Three at a time: enough to be quick without starving the GPU.
let next = 0;
let done = 0;
await Promise.all(Array.from({ length: 3 }, async () => {
  while (next < jobs.length) {
    const job = jobs[next++];
    try {
      await job.run();
      console.log(`[${++done}/${jobs.length}] ${job.name}`);
    } catch (error) {
      errors.push(`${job.name}: ${error.message.split("\n")[0]}`);
      console.log("FAILED", job.name, error.message.split("\n")[0]);
    }
  }
}));
await browser.close();

const report = [...failures.values()]
  .map((f) => ({ ...f, scenes: [...f.scenes].sort() }))
  .sort((a, b) => a.palette.localeCompare(b.palette) || a.ratio - b.ratio);
writeFileSync(OUT + "contrast.json", JSON.stringify(report, null, 1));

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const groups = new Map();
for (const shot of shots) {
  const key = `${shot.route} · ${shot.scene} · ${shot.width}px`;
  groups.set(key, [...(groups.get(key) || []), shot]);
}
const order = (k) => [ROUTES.indexOf(k.split(" · ")[0]), k.includes(" · page · ") ? 0 : 1];
const keys = [...groups.keys()].sort((a, b) => order(a)[0] - order(b)[0] || order(a)[1] - order(b)[1] || a.localeCompare(b, "en", { numeric: true }));
const body = keys.map((key) => {
  const cells = groups.get(key).sort((a, b) => a.palette.localeCompare(b.palette))
    .map((s) => `<figure><figcaption>${esc(LABEL[s.palette])}</figcaption>${s.files.map((f) => `<img loading="lazy" src="${f}" alt="">`).join("")}</figure>`);
  return `<details ${key.includes(" · page · ") ? "" : "open"}><summary>${esc(key)}</summary><div class="${key.endsWith("1440px") ? "wide" : "narrow"}">${cells.join("")}</div></details>`;
}).join("\n");
const rows = report.map((f) => `<tr><td>${esc(LABEL[f.palette])}</td><td>${esc(f.where)}</td><td>${esc(f.text)}</td><td><span style="background:${f.bg};color:${f.fg}">${f.fg} on ${f.bg}</span></td><td>${f.ratio} / ${f.need}</td><td>${f.art ? "over artwork or gradient" : "flat color"}</td></tr>`).join("");
writeFileSync(OUT + "index.html", `<!doctype html><meta charset="utf-8"><title>Djuppe palette preview</title>
<style>body{margin:24px;font:14px/1.5 system-ui;background:#777;color:#111}h1,h2,p,ul{margin:0 0 12px}section{background:#fff;padding:16px;margin-bottom:16px}
summary{cursor:pointer;background:#fff;padding:8px 12px;margin-top:6px;font-weight:600}div{display:flex;gap:16px;align-items:flex-start;padding:12px 0}
figure{margin:0;flex:1;min-width:0}.narrow figure{flex:0 0 320px}img{display:block;width:100%}figcaption{background:#111;color:#fff;padding:4px 8px}
table{border-collapse:collapse}td{border:1px solid #ccc;padding:3px 8px;vertical-align:top}td span{padding:0 6px;white-space:nowrap}</style>
<section><h1>Djuppe palette preview</h1><p>${esc(BASE)} · ${shots.length} captures · roles approved 2026-12-20. The header is a placeholder until R4, and the reduced-motion and no-WebGL still is simulated until R5.</p>
<h2>Problems while capturing: ${errors.length}</h2><ul>${errors.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>
<h2>Direct image links</h2><ul>${links.sort().map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
<h2>Text below the contrast minimum: ${report.length}</h2><table>${rows}</table></section>
${body}`);
console.log(`${shots.length} captures, ${report.length} contrast findings, ${errors.length} problems → ${OUT}index.html`);
if (errors.length) { console.log(errors.join("\n")); process.exitCode = 1; }
