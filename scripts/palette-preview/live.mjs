// Headed test browser with a palette switcher (R1 preview, plans/PALETTE_ROLLOUT.md).
// Throwaway profile; nothing saved. The overrides apply only inside this window.
//   PLAYWRIGHT_CORE=... node scripts/palette-preview/live.mjs
import { mkdirSync } from "node:fs";
import { PALETTES, PALETTE_NAMES, css } from "./map.mjs";
import { BASE, CHROME, GPU_ARGS, OUT, captureStill, chromium } from "./shared.mjs";
import { switchConfig, switchMock } from "./switch.mjs";

mkdirSync(OUT, { recursive: true });
const VARIANTS = {
  bl: { label: PALETTES.bl, css: css("bl"), palette: PALETTE_NAMES.bl },
  sc: { label: PALETTES.sc, css: css("sc"), palette: PALETTE_NAMES.sc },
  today: { label: "Today's site", css: "", palette: PALETTE_NAMES.bl },
};
const JUMPS = [["Home", "/"], ["Material Intelligence", "/#.material-section"], ["Process", "/#.process-section"],
  ["About", "/#.about-section"], ["Capabilities", "/#.capabilities-section"], ["Contact", "/#.contact-section"],
  ["Editorial project", "/work/observation-tower"], ["Gallery", "/work/flowers"],
  ["Featured project", "/work/white-folded-sculpture"], ["404", "/work/does-not-exist"]];

function boot({ VARIANTS, JUMPS, firstRibbon }) {
  const ids = Object.keys(VARIANTS);
  let id = sessionStorage.getItem("mock-variant") || "bl";
  let ribbon = sessionStorage.getItem("mock-ribbon") || firstRibbon;
  // Proposed for R4: a soft fade in the hero's color, so the turning ribbon can't wash out the
  // header. It replaces the shade across the top of the hero.
  const FADE = `body:not(:has(.hero-ribbon)) .nav[data-surface="hero"]:not([data-scrolled],[data-condensed],[data-menu])::before{content:"";position:absolute;z-index:-1;inset:0 0 -48px;pointer-events:none;background:linear-gradient(180deg,var(--surface-bg) 0 48px,transparent)}
    .hero:not(:has(.hero-ribbon)){background:radial-gradient(circle at 58% 48%,color-mix(in srgb,var(--palette-glow) 24%,transparent),transparent 30%),var(--surface-bg) !important}`;
  let fade = sessionStorage.getItem("mock-fade-top") !== "off";
  const fstyle = document.createElement("style");
  const RIBBON = { live: "Current ribbon", still: "Still-first ribbon", none: "No ribbon" };
  const RCSS = {
    live: "",
    none: `.hero-static,.hero-scene{visibility:hidden !important}`,
    still: `.hero-static{visibility:hidden !important}
      .hero-scene canvas{opacity:0;transition:opacity .9s ease}
      .hero.mock-live .hero-scene canvas{opacity:1}
      .hero::before{content:"";position:absolute;z-index:1;inset:0;background:url(/__mock/ribbon-still.png) center/cover no-repeat;pointer-events:none;transition:opacity .9s ease}
      .hero.mock-live::before{opacity:0}`,
  };
  // Copper finder: outlines every element drawn in one of the plan's copper values.
  const COPPERS = ["9a4a26", "7a3315", "e4a57a", "f5d6ba", "8c3f1e", "f8e2cc"].map((h) => h.match(/../g).map((x) => parseInt(x, 16)));
  const ink = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  function isCopper(value) {
    ink.clearRect(0, 0, 1, 1);
    ink.fillStyle = value;
    ink.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ink.getImageData(0, 0, 1, 1).data;
    return a > 60 && COPPERS.some((c) => Math.abs(c[0] - r) + Math.abs(c[1] - g) + Math.abs(c[2] - b) < 8);
  }
  function findCopper() {
    const hits = [];
    for (const el of document.body.querySelectorAll("*")) {
      if (el.closest("#mock-switch") || hits.some((h) => h.text && h.el.contains(el))) continue;
      if (!el.checkVisibility({ visibilityProperty: true }) || !el.getBoundingClientRect().width) continue;
      const cs = getComputedStyle(el);
      const text = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if (text && isCopper(cs.color)) hits.push({ el, text: true, what: el.textContent.trim().replace(/\s+/g, " ").slice(0, 34) });
      else if (el instanceof SVGGeometryElement && cs.stroke !== "none" && isCopper(cs.stroke)) hits.push({ el, what: "drawn curve" });
      else if (parseFloat(cs.borderTopWidth) && cs.borderTopStyle !== "none" && isCopper(cs.borderTopColor)) hits.push({ el, what: "rule or ring edge" });
    }
    return hits;
  }
  const boxes = document.createElement("div");
  boxes.id = "mock-boxes";
  let finding = sessionStorage.getItem("mock-copper") === "on";
  let current = -1;
  function draw() {
    if (!boxes.isConnected) document.documentElement.append(boxes);
    const hits = finding ? findCopper() : [];
    boxes.replaceChildren(...hits.map((h, i) => {
      const r = h.el.getBoundingClientRect();
      const box = document.createElement("i");
      box.style.cssText = `position:fixed;z-index:2147483646;pointer-events:none;left:${r.left - 5}px;top:${r.top - 5}px;width:${r.width + 10}px;height:${r.height + 10}px;border:${i === current ? "4px solid" : "2px dashed"} #ff00d4;border-radius:4px`;
      return box;
    }));
    const count = document.getElementById("mock-count");
    if (count) count.textContent = finding ? `${hits.length} on this page` : "off";
  }
  function toggleCopper(on = !finding) {
    finding = on;
    current = -1;
    sessionStorage.setItem("mock-copper", on ? "on" : "off");
    draw();
  }
  function nextCopper() {
    if (!finding) toggleCopper(true);
    const hits = findCopper();
    if (!hits.length) return;
    current = (current + 1) % hits.length;
    hits[current].el.scrollIntoView({ block: "center", behavior: "instant" });
    draw();
    const label = document.getElementById("mock-at");
    if (label) label.textContent = `${current + 1}/${hits.length}: ${hits[current].what}`;
  }
  const style = document.createElement("style");
  const rstyle = document.createElement("style");
  function apply() {
    style.textContent = VARIANTS[id].css;
    document.documentElement.dataset.palette = VARIANTS[id].palette;
    rstyle.textContent = RCSS[ribbon];
    fstyle.textContent = fade ? FADE : "";
    document.querySelectorAll("#mock-switch button[data-fade]").forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.fade === "on") === fade)));
    sessionStorage.setItem("mock-variant", id);
    document.querySelectorAll("#mock-switch button[data-id]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.id === id)));
    document.querySelectorAll("#mock-switch button[data-r]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.r === ribbon)));
  }
  // The swatches mocked into the site's own headers report their choice here.
  document.addEventListener("mock-palette", (e) => { id = e.detail; apply(); });
  // The site flags "ready" before the ribbon has drawn on slow devices, so hold the still
  // for a run of rendered frames after the flag before crossfading to the live canvas.
  function handoff() {
    const scene = document.querySelector(".hero-scene");
    if (!scene || scene.dataset.mockSched || document.querySelector(".hero-static")?.dataset.dimmed !== "true") return;
    scene.dataset.mockSched = "1";
    let n = 0;
    const tick = () => { if (++n >= 24) document.querySelector(".hero")?.classList.add("mock-live"); else requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }
  function setRibbon(k) {
    ribbon = k;
    sessionStorage.setItem("mock-ribbon", k);
    if (k === "still") location.reload();
    else apply();
  }
  function jump(path) {
    const [page, selector] = path.split("#");
    if (location.pathname !== page) { if (selector) sessionStorage.setItem("mock-jump", selector); location.assign(page); return; }
    if (selector) document.querySelector(selector)?.scrollIntoView({ behavior: "instant" });
    else scrollTo({ top: 0, behavior: "instant" });
  }
  async function toggleSlow() {
    const on = await window.mockSlow();
    document.getElementById("mock-slow").textContent = on ? "on" : "off";
    if (on) location.reload();
  }
  function mount() {
    if (document.getElementById("mock-switch")) return;
    document.head.append(style, rstyle, fstyle);
    const bar = document.createElement("div");
    bar.id = "mock-switch";
    bar.innerHTML = `<style>#mock-switch{position:fixed;left:12px;bottom:12px;z-index:2147483647;display:flex;flex-direction:column;gap:2px;padding:8px;max-height:calc(100vh - 24px);overflow-y:auto;background:rgb(15 15 15/.88);border-radius:8px;font:500 11px/1.2 ui-monospace,Menlo,monospace;color:#eee;box-shadow:0 6px 24px rgb(0 0 0/.35)}#mock-switch b{font-weight:600;padding:6px 4px 4px;opacity:.7}#mock-switch button{all:unset;cursor:pointer;padding:4px 8px;border-radius:5px;color:#ddd}#mock-switch button:hover{background:#333}#mock-switch button[aria-pressed=true]{background:#eee;color:#111}#mock-switch .hide{opacity:.55;text-align:right}</style><b>TOP OF HOMEPAGE</b>` +
      `<button data-fade="on">Soft fade behind header (proposed)</button><button data-fade="off">As built now</button>` +
      `<b>HERO RIBBON</b>` + Object.entries(RIBBON).map(([k, label]) => `<button data-r="${k}">${label}</button>`).join("") +
      `<b>PALETTE · keys 1–3</b>` +
      ids.map((k, i) => `<button data-id="${k}">${i + 1}. ${VARIANTS[k].label}</button>`).join("") +
      `<b>COPPER ACCENTS</b><button data-copper>c. Outline them: <span id="mock-count">off</span></button>` +
      `<button data-next>n. Jump to the next one</button><span id="mock-at" style="padding:2px 8px;opacity:.7;max-width:230px"></span>` +
      `<button data-phone>Phone width on / off</button><b>GO TO</b>` + JUMPS.map(([label, path]) => `<button data-jump="${path}">${label}</button>`).join("") +
      `<button data-slow>s. Slow phone: <span id="mock-slow">off</span></button><button data-replay>r. Replay page load</button>` +
      `<button class="hide" data-hide>hide (h)</button>`;
    bar.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.fade) { fade = b.dataset.fade === "on"; sessionStorage.setItem("mock-fade-top", b.dataset.fade); apply(); }
      else if (b.dataset.id) { id = b.dataset.id; apply(); }
      else if (b.dataset.jump) jump(b.dataset.jump);
      else if (b.dataset.r) setRibbon(b.dataset.r);
      else if (b.dataset.copper !== undefined) toggleCopper();
      else if (b.dataset.next !== undefined) nextCopper();
      else if (b.dataset.phone !== undefined) window.mockPhone();
      else if (b.dataset.slow !== undefined) toggleSlow();
      else if (b.dataset.replay !== undefined) location.reload();
      else bar.style.display = "none";
    });
    document.body.append(bar);
    addEventListener("keydown", (e) => {
      if (e.target.closest?.("input,textarea") || e.metaKey || e.ctrlKey) return;
      const n = Number(e.key);
      if (n >= 1 && n <= ids.length) { id = ids[n - 1]; apply(); }
      if (e.key === "c") toggleCopper();
      if (e.key === "n") nextCopper();
      if (e.key === "s") toggleSlow();
      if (e.key === "r") location.reload();
      if (e.key === "h") bar.style.display = bar.style.display === "none" ? "" : "none";
    });
    apply();
    handoff();
    setInterval(draw, 200); // follows scrolling, reveals and palette changes
    window.mockSlow?.("get").then((on) => { const el = document.getElementById("mock-slow"); if (el) el.textContent = on ? "on" : "off"; });
    const pending = sessionStorage.getItem("mock-jump");
    if (pending) { sessionStorage.removeItem("mock-jump"); setTimeout(() => document.querySelector(pending)?.scrollIntoView({ behavior: "instant" }), 600); }
    // Route changes swap the DOM without a reload: keep the panel, styles and header current.
    new MutationObserver(() => {
      const host = document.querySelector("dialog[open]") || document.body;
      if (bar.parentElement !== host) host.append(bar);
      if (!style.isConnected) document.head.append(style, rstyle, fstyle);
      handoff();
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-dimmed", "open"] });
  }
  // Palette and ribbon styles go in before the page's first paint; the panel waits for the DOM.
  const early = () => { document.documentElement.append(style, rstyle, fstyle); apply(); };
  if (document.documentElement) early();
  else new MutationObserver((_, o) => { if (document.documentElement) { o.disconnect(); early(); } }).observe(document, { childList: true });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
}

const browser = await chromium.launch({
  headless: false,
  executablePath: CHROME,
  args: ["--window-size=1440,900", "--window-position=0,30"],
});
// The viewport follows the window, so the ribbon still is captured at the window's real size.
const ctx = await browser.newContext({ viewport: null });
let stillPath = null;
await ctx.route("**/__mock/ribbon-still.png", (r) => (stillPath ? r.fulfill({ path: stillPath, contentType: "image/png" }) : r.abort()));
let slow = false;
await ctx.exposeBinding("mockSlow", async ({ page }, arg) => {
  if (arg !== "get") {
    slow = !slow;
    const cdp = await ctx.newCDPSession(page);
    await cdp.send("Network.enable");
    await cdp.send("Network.setCacheDisabled", { cacheDisabled: slow });
    await cdp.send("Network.emulateNetworkConditions", slow
      ? { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 }
      : { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: slow ? 4 : 1 });
  }
  return slow;
});
// Narrows the window so the phone menu appears, and widens it again.
await ctx.exposeBinding("mockPhone", async ({ page }) => {
  const cdp = await ctx.newCDPSession(page);
  const { windowId, bounds } = await cdp.send("Browser.getWindowForTarget");
  await cdp.send("Browser.setWindowBounds", { windowId, bounds: { width: bounds.width > 900 ? 500 : 1440 } });
});
await ctx.addInitScript(switchMock, switchConfig);
await ctx.addInitScript(boot, { VARIANTS, JUMPS, firstRibbon: process.env.START === "r4" ? "live" : "still" });
const page = await ctx.newPage();
await page.goto(BASE + "/");
const [vw, vh] = await page.evaluate(() => [innerWidth, innerHeight]);
{
  const headless = await chromium.launch({ executablePath: CHROME, args: GPU_ARGS });
  const path = `${OUT}ribbon-still-${vw}x${vh}.png`;
  await captureStill(headless, vw, vh, path);
  stillPath = path;
  await headless.close();
}
await page.reload();
// START=viewer opens straight on a gallery photo viewer, in Slate & Chalk.
if (process.env.START === "viewer") {
  await page.goto(BASE + "/work/flowers", { waitUntil: "networkidle" });
  await page.locator('[class*="ProjectGallery-module"][class*="__frame"]').first().click();
  await page.keyboard.press("2");
}
console.log("test browser open", vw, "x", vh);
// If the page is closed but the window stays, open a fresh page instead of leaving it blank.
async function reopen() {
  if (!browser.isConnected() || ctx.pages().length) return;
  const pg = await ctx.newPage().catch(() => null);
  if (pg) { pg.on("close", reopen); await pg.goto(BASE + "/").catch(() => {}); }
}
ctx.on("page", (pg) => pg.on("close", reopen));
page.on("close", reopen);
await new Promise((r) => browser.on("disconnected", r));
console.log("closed");
