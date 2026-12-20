"use client";

import { useLayoutEffect } from "react";
import { paintThemeColor, savedPalette, showPalette } from "@/app/_palette/choice";

/** Keeps the page on the saved choice where the restore script can't. Renders nothing. */
export function PaletteSync() {
  useLayoutEffect(() => {
    function restore() {
      const saved = savedPalette();
      if (saved) showPalette(saved);
      else paintThemeColor();
    }
    // Covers a page React renders itself, where the inline script never runs.
    restore();

    // Next can write the theme-color tag again, with the default, as routes change.
    const head = new MutationObserver(paintThemeColor);
    head.observe(document.head, { childList: true, subtree: true, attributeFilter: ["content"] });

    // A page brought back from the back-forward cache still wears its old palette.
    function handlePageShow(event: PageTransitionEvent) {
      if (event.persisted) restore();
    }
    window.addEventListener("pageshow", handlePageShow);
    return () => {
      head.disconnect();
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, []);

  return null;
}
