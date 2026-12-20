// The R1 role map, approved 2026-12-20: which palette pair each surface and state takes, and the CSS that
// applies it to the real pages without changing a component. render.mjs and live.mjs both read
// this. The colors come from app/_palette/palette.ts; these are preview overrides for the surfaces
// that do not yet take their roles from it.
import { createPalettes } from "../../app/_palette/palette.ts";

const palettes = createPalettes();
export const PALETTE_NAMES = { bl: "blue-limestone", sc: "slate-chalk" };
export const PALETTES = Object.fromEntries(
  Object.entries(PALETTE_NAMES).map(([key, name]) => [key, palettes[name].label]),
);
const roles = Object.fromEntries(Object.entries(PALETTE_NAMES).map(([key, name]) => [key, Object.fromEntries(
  Object.entries(palettes[name].pairs).map(([pair, { bg, text, muted, accent }]) =>
    [pair, { bg, fg: text, muted, copper: accent }]),
)]));

const FEATURED = '[class*="FeaturedWork-module"][class*="__work"]';
const GALLERY = '[class*="ProjectGallery-module"]';
const FRAME = '[class*="GalleryFrame-module"]';
const DETAIL_PAGE = '[class*="page-module"][class*="__featuredPage"]';

// pair: [Blue & Limestone, Slate & Chalk]
export const SURFACES = [
  { name: "Hero", pair: ["hero", "hero"], select: [".hero"] },
  { name: "Selected work: wide block", pair: ["gallery", "gallery"], select: [`${FEATURED}[data-layout="wide"]`] },
  { name: "Selected work: landscape and portrait blocks", pair: ["panel", "panel"], select: [`${FEATURED}[data-layout="landscape"]`, `${FEATURED}[data-layout="portrait"]`] },
  { name: "Works archive and register", pair: ["gallery", "gallery"], select: [".works"] },
  { name: "Archive text panels", pair: ["panel", "panel"], select: [".horizontal-frame", ".measured-copy"] },
  { name: "Material Intelligence", pair: ["panel", "panel"], select: [".material-section"] },
  { name: "Process", pair: ["process", "process"], select: [".process-section"] },
  { name: "About (A20)", pair: ["panel", "hero"], select: [".about-section"] },
  { name: "Capabilities (A20)", pair: ["gallery", "gallery"], select: [".capabilities-section"] },
  { name: "Contact and homepage footer", pair: ["contact", "contact"], select: [".contact-section"] },
  { name: "Mobile menu", pair: ["gallery", "gallery"], select: [".mobile-menu"] },
  { name: "Editorial project page", pair: ["gallery", "gallery"], select: [".project-page"] },
  { name: "Next project and project footers", pair: ["panel", "panel"], select: [".project-next", ".project-page-footer"] },
  { name: "Featured detail page", pair: ["panel", "panel"], select: [DETAIL_PAGE] },
  { name: "Gallery page", pair: ["gallery", "gallery"], select: [`${GALLERY}[class*="__gallery"]`] },
  { name: "Gallery header, footer and slate blocks", pair: ["panel", "panel"], select: [`${GALLERY}[class*="__slate"]`] },
  { name: "Gallery viewer", pair: ["panel", "panel"], select: [`${GALLERY}[class*="__viewer"]`] },
  { name: "Full-frame viewer", pair: ["panel", "panel"], select: [`${FRAME}[class*="__dialog"]`] },
  { name: "404", pair: ["hero", "hero"], select: [".not-found"] },
];

// Text the site draws in a quieter grey today.
const MUTED = [".section-kicker", ".hero-spec", ".works-header p", ".project-feature-info p", ".project-note",
  ".study-copy p", ".horizontal-copy p", ".material-stage-index", ".material-stage h3", ".material-stage p",
  ".process-header p", ".process-step", ".about-copy p", ".capabilities-head p", ".capability-item p",
  ".site-footer", ".project-back", ".project-page-note", ".project-story-body p",
  '[class*="FeaturedWork-module"][class*="__description"]'];
// Warm today, so each takes its surface's copper (A7, A23).
// The label class is doubled so it outranks ".about-copy p" and its neighbours.
const ACCENT_TEXT = [".section-kicker.section-kicker", ".material-stage.is-active .material-stage-index", ".capability-item:hover",
  '[class*="FeaturedWork-module"][class*="__category"]', ".mobile-menu a[aria-current]"];

export function css(palette) {
  const r = roles[palette];
  const i = palette === "bl" ? 0 : 1;
  const copper = "#E4A57A"; // the light copper, used only for glows and artwork light
  const cool = palette === "bl" ? "#476A87" : "#68506F";
  const mix = (a, pct, b = "transparent") => `color-mix(in srgb, ${a} ${pct}%, ${b})`;
  let s = "";
  for (const { pair, select } of SURFACES) {
    const p = r[pair[i]];
    const accent = p.copper;
    s += `${select.join(",")}{--sbg:${p.bg};--sfg:${p.fg};--smuted:${p.muted};--saccent:${accent};` +
      `--white:${p.fg};--ink:${p.bg};--silver:${p.fg};--steel:${p.muted};--accent:${accent};--on-slate:${p.fg};` +
      `--slate:${p.bg};--line:${mix(p.fg, 24)};background:${p.bg} !important;color:${p.fg} !important;}\n`;
  }
  const hero = r.hero, gallery = r.gallery, panel = r.panel, contact = r.contact;

  // Page ground, browser-owned surfaces and the skip link.
  s += `html,body{background:${hero.bg} !important;color:${hero.fg};}\n`;
  s += `html{scrollbar-color:${panel.bg} ${gallery.bg};}\n`;
  s += `::selection{background:var(--sfg,${hero.fg});color:var(--sbg,${hero.bg});}\n`;
  s += `a[href="#main-content"]{background:${gallery.bg} !important;color:${gallery.fg} !important;}\n`;

  // Text, links and separators.
  s += `${MUTED.join(",")}{color:var(--smuted) !important;}\n`;
  s += `.material-stage.is-active h3,.material-stage.is-active p,.process-step.is-active{color:var(--sfg) !important;}\n`;
  s += `${ACCENT_TEXT.join(",")}{color:var(--saccent) !important;}\n`;
  s += `.pair-meta,.works-index,.works-index-list a,.process-steps,.process-step,.process-drawing,.dimension-list,` +
    `.dimension-list div,.project-page-meta,.fabrication-notes,.fabrication-notes li,.mobile-menu a,.project-back,` +
    `${GALLERY}[class*="__gallery"] section,.workshop footer>div,${GALLERY}[class*="__slate"] div{border-color:var(--line) !important;}\n`;
  s += `.contact-link,.hero-enter span:first-child{border-color:${mix("var(--sfg)", 45)} !important;}\n`;

  // Focus, hover, active and selected.
  s += `:focus-visible{outline-color:var(--saccent,${hero.fg}) !important;}\n`;
  s += `.works-index-list a:hover,.works-index-list a:focus-visible{background:${mix("var(--sfg)", 8)} !important;}\n`;
  s += `.project-back:hover,.project-back:focus-visible{color:var(--sfg) !important;border-color:var(--sfg) !important;}\n`;
  s += `.contact-link:hover,.contact-link:focus-visible{color:var(--sbg) !important;}\n`;
  s += `${GALLERY}[class*="__gallery"] a:hover [class*="__caption"],${GALLERY}[class*="__viewer"] button:hover{color:var(--accent) !important;}\n`;
  s += `.material-stage.is-active{border-top-color:${mix("var(--saccent)", 70)} !important;}\n`;

  // The landscape block keeps its warm corner light, retuned to copper (A7).
  s += `${FEATURED}[data-layout="landscape"]{background:radial-gradient(ellipse at 2% 74%,${mix(copper, 14)},transparent 47%),${panel.bg} !important;}\n`;
  s += `${FEATURED}{border-top-color:var(--line) !important;}\n`;

  // Viewers and photo surrounds.
  s += `${FRAME}[class*="__dialog"],${FRAME}[class*="__dialog"] button{border-color:${mix(panel.fg, 45)} !important;}\n`;
  s += `${FRAME}[class*="__dialog"]::backdrop{background:${mix(panel.bg, 80, "#000")} !important;opacity:.94;}\n`;
  s += `${GALLERY}[class*="__viewer"]::backdrop{background:${panel.bg} !important;}\n`;
  s += `.project-media,.portrait,${FRAME}[class*="__photo"]{background-color:${mix("var(--sfg)", 8, "var(--sbg)")} !important;}\n`;
  s += `.project-media:not(.is-photographic){background-image:radial-gradient(circle at 70% 35%,${mix(copper, 40)},transparent 48%) !important;}\n`;

  // Hero: warm light behind the copper wordmark and heated ribbon, and a vignette in the
  // surface's own darker shade instead of near-black.
  s += `.hero{background:radial-gradient(circle at 58% 48%,${mix(copper, 24)},transparent 30%),` +
    `radial-gradient(ellipse 62% 28% at 16% 0%,${mix(copper, 20)},transparent 70%),${hero.bg} !important;}\n`;
  s += `.hero-grain{background-image:radial-gradient(ellipse 82% 76% at 52% 46%,transparent 54%,${mix(mix(hero.bg, 70, "#000"), 60)} 100%) !important;}\n`;
  s += `.hero-copy h2 em,.hero-copy p:not(.section-kicker){color:${hero.fg} !important;}\n`;
  s += `.hero-heat-line{background:linear-gradient(transparent,#9A4A26 25%,#F1E8D2 52%,${cool} 70%,transparent) !important;box-shadow:0 0 22px ${mix(copper, 45)} !important;}\n`;

  // Material stage light, Process curve, Contact glow and the line under the header.
  s += `.material-backdrop{mix-blend-mode:screen;opacity:.8;}\n`;
  s += `.material-stages::before{background:linear-gradient(90deg,transparent,${mix("var(--sbg)", 90)} 9% 91%,transparent) !important;}\n`;
  s += `.specimen-ring{border-color:${mix("var(--sfg)", 30)} !important;border-top-color:${mix("var(--sfg)", 68)} !important;}\n`;
  s += `.material-section[data-stage="4"] .specimen-ring{border-top-color:${copper} !important;border-right-color:${cool} !important;}\n`;
  s += `.specimen-axis-x,.specimen-axis-y{background:var(--line) !important;}\n`;
  s += `.process-line{stroke:var(--sfg) !important;}\n.process-hot{stroke:var(--saccent) !important;}\n`;
  s += `.process-drawing{background-image:linear-gradient(${mix("var(--sfg)", 8)} 1px,transparent 1px),linear-gradient(90deg,${mix("var(--sfg)", 8)} 1px,transparent 1px) !important;}\n`;
  s += `.process-drawing text{fill:var(--smuted) !important;}\n`;
  s += `.contact-section{background:radial-gradient(circle at 50% 84%,${mix(copper, 30)},transparent 30%),${contact.bg} !important;}\n`;
  s += `.contact-section::before{border-color:${mix(contact.fg, 16)} !important;box-shadow:inset 0 -90px 160px ${mix(copper, 14)} !important;}\n`;
  s += `.nav::after{background:linear-gradient(90deg,transparent,${copper} 22%,${cool} 62%,transparent) !important;}\n`;

  // Header: R4 designs the real treatment. Until then it takes the text color of whatever
  // surface is under it (see followHeader), so captures stay readable.
  s += `.nav{mix-blend-mode:normal !important;color:var(--mock-nav,${hero.fg}) !important;}\n`;
  return s;
}

// Runs in the page. Keeps the placeholder header color matched to the surface beneath it.
export function followHeader() {
  const nav = document.querySelector(".nav");
  if (!nav) return;
  const under = document.elementsFromPoint(innerWidth / 2, nav.offsetHeight / 2)
    .find((el) => !nav.contains(el) && !el.closest("#mock-switch"));
  const color = under && getComputedStyle(under).getPropertyValue("--sfg").trim();
  if (color) nav.style.setProperty("--mock-nav", color);
  else nav.style.removeProperty("--mock-nav");
}
