// The visitor's palette choice (A18): kept in their browser as the palette name, and shown
// through <html data-palette> and the theme-color tag.

import { DEFAULT_PALETTE, createPalettes, type PaletteName } from "./palette";

export const STORAGE_KEY = "djuppe-palette";

export const palettes = createPalettes();

const isPaletteName = (value: unknown): value is PaletteName =>
  typeof value === "string" && Object.hasOwn(palettes, value);

/** The stored choice, or null when there is none worth using. */
export function savedPalette() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return isPaletteName(value) ? value : null;
  } catch {
    return null; // storage blocked
  }
}

/** The palette on screen. */
export function currentPalette() {
  const value = document.documentElement.dataset.palette;
  return isPaletteName(value) ? value : DEFAULT_PALETTE;
}

export function paintThemeColor() {
  const color = palettes[currentPalette()].themeColor;
  for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
    if (meta.content !== color) meta.content = color;
  }
}

export function showPalette(name: PaletteName) {
  document.documentElement.dataset.palette = name;
  paintThemeColor();
}

/** A visitor's switch: remembered, and faded in unless they ask for less motion. */
export function choosePalette(name: PaletteName) {
  try {
    localStorage.setItem(STORAGE_KEY, name);
  } catch {
    // Storage is blocked: the choice lasts as long as the page does.
  }
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) showPalette(name);
  else document.startViewTransition(() => showPalette(name));
}

/**
 * Inline script for the initial document: applies a saved choice before the first paint, so the
 * pages can stay static. Anything missing, unknown or unreadable leaves the default in place.
 */
export function restoreScript() {
  const themeColors = JSON.stringify(
    Object.fromEntries(Object.entries(palettes).map(([name, palette]) => [name, palette.themeColor])),
  );
  return `(function(){try{var c=${themeColors},p=localStorage.getItem(${JSON.stringify(STORAGE_KEY)});if(!Object.prototype.hasOwnProperty.call(c,p))return;document.documentElement.setAttribute("data-palette",p);var m=document.querySelectorAll('meta[name="theme-color"]');for(var i=0;i<m.length;i++)m[i].setAttribute("content",c[p])}catch(e){}})()`;
}
