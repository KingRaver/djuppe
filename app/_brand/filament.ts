import { colors } from "../_palette/palette";

// Each ellipse turns a little further along the same curve. Rendering the SVG
// at twice its display size keeps the fine lines smooth at intersections.
export function filament() {
  const stops = [colors.mist, colors.chalk, colors.limestone, colors.copper, colors.copperBlush];
  const loops = Array.from({ length: 62 }, (_, index) => {
    const t = index / 61;
    const angle = 2.64 * t - 1.32;
    const x = 74 * Math.sin(angle);
    const y = 68 * Math.sin(2 * angle);
    const radiusX = 100 + 40 * Math.cos(angle * 1.6);
    const radiusY = 27 + 28 * Math.sin(angle) ** 2;
    const weight = 0.7 + 0.75 * (1 - Math.abs(2 * t - 1));
    return `<ellipse rx="${radiusX}" ry="${radiusY}" stroke-width="${weight}"
      transform="translate(${x} ${y}) rotate(${angle * 48 - 36})" opacity=".91"/>`;
  });

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="-200 -200 400 400">
    <defs>
      <linearGradient id="wire" x2=".4" y2="1">
        <stop stop-color="${stops[0]}"/>
        <stop offset=".25" stop-color="${stops[1]}"/>
        <stop offset=".5" stop-color="${stops[2]}"/>
        <stop offset=".75" stop-color="${stops[3]}"/>
        <stop offset="1" stop-color="${stops[4]}"/>
      </linearGradient>
    </defs>
    <g transform="rotate(-24)" stroke="url(#wire)" fill="none">${loops.join("")}</g>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
