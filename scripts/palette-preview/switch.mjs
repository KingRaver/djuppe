// The palette switch mockup (A18, plans/PALETTE_ROLLOUT.md): two swatches in the site header, the
// phone menu and the gallery headers, in the live.mjs window only. Nothing here ships.
import { createPalettes } from "../../app/_palette/palette.ts";

export const switchConfig = {
  palettes: Object.fromEntries(
    Object.entries(createPalettes()).map(([name, { label, pairs }]) => [name, { label, pairs }]),
  ),
};

// Runs in the page, so it is self-contained.
export function switchMock({ palettes }) {
  const gallery = 'header[data-surface="panel"]:not(.nav)';
  const style = document.createElement("style");
  style.textContent = `
    .mock-swatches{display:flex}
    .mock-swatches button{all:unset;cursor:pointer;display:grid;place-items:center;width:32px;height:44px}
    .mock-swatches i{width:14px;height:14px;border-radius:50%;box-shadow:0 0 0 1px color-mix(in srgb,currentColor 45%,transparent)}
    .mock-swatches button[aria-pressed="true"] i{outline:1.5px solid currentColor;outline-offset:3px}
    .mock-swatches button:focus-visible{outline:2px solid var(--surface-focus);outline-offset:-4px}
    .nav .nav-inner{position:relative}
    .nav .mock-swatches{position:absolute;right:0;top:50%;translate:0 -50%}
    .nav .workshop-status{margin-right:84px}
    .nav:has(.menu-toggle.is-open) .mock-swatches{display:none}
    .mobile-menu .mock-swatches{align-items:center;gap:6px;margin-top:2rem}
    .mobile-menu .mock-swatches span{margin-right:auto}
    ${gallery} .mock-swatches{margin-left:12px}
    @media(max-width:900px){.nav .mock-swatches{right:52px}${gallery}>div{position:relative}${gallery} .mock-swatches{position:absolute;right:0;top:12px}}
    @media(prefers-reduced-motion:no-preference){html.mock-fade *,html.mock-fade *::before,html.mock-fade *::after{transition:background-color .33s ease,color .33s ease,border-color .33s ease !important}}`;

  const current = () => document.documentElement.dataset.palette || "blue-limestone";

  function choose(name) {
    const root = document.documentElement;
    root.classList.add("mock-fade");
    setTimeout(() => root.classList.remove("mock-fade"), 450);
    root.dataset.palette = name;
    document.dispatchEvent(new CustomEvent("mock-palette", { detail: name === "slate-chalk" ? "sc" : "bl" }));
    sync();
  }

  function swatches(label) {
    const group = document.createElement("div");
    group.className = "mock-swatches";
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", "Palette");
    if (label) group.innerHTML = `<span class="mono">${label}</span>`;
    for (const [name, palette] of Object.entries(palettes)) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.name = name;
      button.setAttribute("aria-label", palette.label);
      button.title = palette.label;
      const dot = document.createElement("i");
      dot.style.background = `linear-gradient(135deg,${palette.pairs.hero.bg} 50%,${palette.pairs.hero.text} 50%)`;
      button.append(dot);
      button.addEventListener("click", () => choose(name));
      group.append(button);
    }
    return group;
  }

  function place(host, label) {
    // From R6 the site has its own swatches; the mock stands aside for them.
    if (host && !host.querySelector(":scope > .mock-swatches, :scope > .palette-switch")) host.append(swatches(label));
  }

  function sync() {
    if (!style.isConnected) document.head?.append(style);
    place(document.querySelector(".nav .nav-inner"));
    place(document.querySelector(".mobile-menu"), "Palette");
    place(document.querySelector(`${gallery} > div`));
    for (const button of document.querySelectorAll(".mock-swatches button"))
      button.setAttribute("aria-pressed", String(button.dataset.name === current()));
  }

  // The swatches go in after the page has hydrated, so React never sees them as a mismatch.
  const start = () => setTimeout(() => { sync(); setInterval(sync, 120); }, 600);
  if (document.readyState === "complete") start();
  else addEventListener("load", start);
}
