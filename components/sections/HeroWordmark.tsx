import { heroWordmarkColors } from "@/app/_palette/palette";

// The heading supplies the accessible name. This drawing keeps the approved letter shapes.
const LETTERS = [
  "M0 0H62Q118 0 118 59V211Q118 270 62 270H0ZM38 32V238H58Q80 238 80 210V60Q80 32 58 32Z",
  "M192 0H230V217Q230 273 179 273Q128 273 128 217V171H164V218Q164 241 178 241Q192 241 192 218Z",
  "M244 0H282V216Q282 241 303 241Q324 241 324 216V0H362V216Q362 273 303 273Q244 273 244 216Z",
  "M377 0H437Q494 0 494 56V116Q494 172 437 172H415V270H377ZM415 32V140H436Q456 140 456 116V56Q456 32 436 32Z",
  "M506 0H566Q623 0 623 56V116Q623 172 566 172H544V270H506ZM544 32V140H565Q585 140 585 116V56Q585 32 565 32Z",
  "M635 0H738V32H673V113H729V145H673V238H739V270H635Z",
].join("");

// Two shallow copper plates, drawn back to front. Each front slice is the polished edge.
const PLATES = 2;
const SLICES = 8;
const PLATE_X = 9;
const PLATE_Y = 6;
const FACE_OFFSETS = [0, 0.53, 0.83, 1];

const LAYERS = Array.from({ length: PLATES * SLICES }, (_, index) => {
  const depth = PLATES * SLICES - index;
  const slice = (depth - 1) % SLICES;
  const edge = slice === 0;
  return {
    x: (PLATE_X * depth) / SLICES,
    y: (PLATE_Y * depth) / SLICES,
    fill: edge ? "url(#relief-edge)" : "url(#relief-side)",
    stroke: edge ? heroWordmarkColors.edgeOutline : heroWordmarkColors.sideOutline,
    strokeWidth: edge ? 1.65 : slice === SLICES - 1 ? 2 : 0.65,
  };
});

export function HeroWordmark() {
  return (
    <svg className="hero-wordmark" viewBox="0 0 870 390" aria-hidden="true" focusable="false">
      <defs>
        <path id="relief-letters" d={LETTERS} />
        <clipPath id="relief-clip">
          <path d={LETTERS} clipRule="evenodd" />
        </clipPath>
        <linearGradient id="relief-edge" gradientUnits="userSpaceOnUse" x1="25" y1="110" x2="760" y2="265">
          {heroWordmarkColors.copperEdge.map((color, index, stops) => (
            <stop key={color} offset={index / (stops.length - 1)} stopColor={color} />
          ))}
        </linearGradient>
        <linearGradient id="relief-side" gradientUnits="userSpaceOnUse" x1="25" y1="110" x2="760" y2="265">
          {heroWordmarkColors.copperSide.map((color, index, stops) => (
            <stop key={color} offset={index / (stops.length - 1)} stopColor={color} />
          ))}
        </linearGradient>
        <linearGradient id="relief-face" gradientUnits="userSpaceOnUse" x1="140" y1="0" x2="165" y2="270">
          {heroWordmarkColors.face.map((color, index) => (
            <stop key={color} offset={FACE_OFFSETS[index]} stopColor={color} />
          ))}
        </linearGradient>
        <linearGradient id="relief-shine" gradientUnits="userSpaceOnUse" x1="287.5" y1="0" x2="527.5" y2="100">
          {[0, 0.067, 0.6, 0.067, 0].map((opacity, index) => (
            <stop key={index} offset={index / 4} stopColor={heroWordmarkColors.shine} stopOpacity={opacity} />
          ))}
        </linearGradient>
        <filter id="relief-shadow" x="-20%" y="-20%" width="140%" height="150%" colorInterpolationFilters="sRGB">
          <feDropShadow dx="0" dy="6" stdDeviation="8.5" floodColor={heroWordmarkColors.shadow} floodOpacity="0.8" />
        </filter>
      </defs>

      {/* paint-order keeps each outline behind its own fill, so only the outer half shows. */}
      <g transform="translate(38 38)" fillRule="evenodd" strokeLinejoin="round" paintOrder="stroke">
        <use
          href="#relief-letters"
          x={PLATE_X * PLATES}
          y={PLATE_Y * PLATES}
          fill={heroWordmarkColors.sideOutline}
          filter="url(#relief-shadow)"
        />
        {LAYERS.map(({ x, y, ...paint }, index) => (
          <use key={index} href="#relief-letters" x={x} y={y} {...paint} />
        ))}
        <use href="#relief-letters" fill="url(#relief-face)" stroke={heroWordmarkColors.faceOutline} strokeWidth="3.7" />
        <rect x="-20" y="-10" width="820" height="320" fill="url(#relief-shine)" clipPath="url(#relief-clip)" />
      </g>
    </svg>
  );
}
