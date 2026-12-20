"use client";

import { useSyncExternalStore } from "react";
import { choosePalette, currentPalette, palettes } from "@/app/_palette/choice";
import { DEFAULT_PALETTE, type PaletteName } from "@/app/_palette/palette";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-palette"] });
  return () => observer.disconnect();
}

/** Two swatches, one per palette (A18). */
export function PaletteSwitch({ label }: { label?: string }) {
  const current = useSyncExternalStore(subscribe, currentPalette, () => DEFAULT_PALETTE);

  return (
    <div className="palette-switch" role="group" aria-label="Palette">
      {label && <span className="mono" aria-hidden="true">{label}</span>}
      {(Object.keys(palettes) as PaletteName[]).map((name) => {
        const { label: paletteName, pairs: { hero } } = palettes[name];
        return (
          <button
            key={name}
            type="button"
            data-name={name}
            aria-label={paletteName}
            aria-pressed={current === name}
            title={paletteName}
            onClick={() => choosePalette(name)}
          >
            <i aria-hidden="true" style={{ background: `linear-gradient(135deg, ${hero.bg} 50%, ${hero.text} 50%)` }} />
          </button>
        );
      })}
    </div>
  );
}
