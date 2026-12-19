// The homepage DJUPPE: ivory letters over four stepped copper slabs. It is drawn rather than
// set in type, so the h1 keeps the real word for layout and assistive tech and this sits on top.
const LETTERS = [
  "M0 0H62Q118 0 118 59V211Q118 270 62 270H0ZM38 32V238H58Q80 238 80 210V60Q80 32 58 32Z",
  "M192 0H230V217Q230 273 179 273Q128 273 128 217V171H164V218Q164 241 178 241Q192 241 192 218Z",
  "M244 0H282V216Q282 241 303 241Q324 241 324 216V0H362V216Q362 273 303 273Q244 273 244 216Z",
  "M377 0H437Q494 0 494 56V116Q494 172 437 172H415V270H377ZM415 32V140H436Q456 140 456 116V56Q456 32 436 32Z",
  "M506 0H566Q623 0 623 56V116Q623 172 566 172H544V270H506ZM544 32V140H565Q585 140 585 116V56Q585 32 565 32Z",
  "M635 0H738V32H673V113H729V145H673V238H739V270H635Z",
].join("");

type Point = [number, number];

const GRADIENTS: { id: string; from: Point; to: Point; colors: string[] }[] = [
  {
    id: "copper",
    from: [0, 240],
    to: [734, 60],
    colors: ["#532413", "#f88b49", "#ffc998", "#ab5632", "#69331e", "#d46a35", "#ffd39a", "#c15c37", "#673523"],
  },
  {
    id: "edge",
    from: [0, 160],
    to: [760, 75],
    colors: ["#b36a39", "#ffecbd", "#c87142", "#f5a053", "#ffedd0", "#cf6230", "#ffbb72", "#6d3120"],
  },
  { id: "side", from: [0, 0], to: [130, 278], colors: ["#ce7843", "#723317", "#3a1b11", "#ab5426", "#68321e"] },
  { id: "face", from: [0, 10], to: [780, 240], colors: ["#fffdf6", "#fff9ed", "#f2e4d3", "#fffcf3"] },
];

// Four slabs of ten slices each, painted back to front. A slab's front slice is the bright lip.
const STEPS = 4;
const SLICES = 10;
const STEP_X = 9.675;
const STEP_Y = 6.75;

const LAYERS = Array.from({ length: STEPS * SLICES }, (_, index) => {
  const depth = STEPS * SLICES - index;
  const slice = ((depth - 1) % SLICES) + 1;
  return {
    x: (STEP_X * depth) / SLICES,
    y: (STEP_Y * depth) / SLICES,
    fill: `url(#relief-${slice === 1 ? "edge" : slice < 4 ? "copper" : "side"})`,
    stroke: slice === SLICES ? "#21110a" : "#64301e",
    strokeWidth: slice === SLICES ? 3 : 1,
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
        {GRADIENTS.map(({ id, from, to, colors }) => (
          <linearGradient
            key={id}
            id={`relief-${id}`}
            gradientUnits="userSpaceOnUse"
            x1={from[0]}
            y1={from[1]}
            x2={to[0]}
            y2={to[1]}
          >
            {colors.map((color, index) => (
              <stop key={index} offset={index / (colors.length - 1)} stopColor={color} />
            ))}
          </linearGradient>
        ))}
        <linearGradient id="relief-shine" gradientUnits="userSpaceOnUse" x1="287.5" y1="0" x2="527.5" y2="100">
          {[0, 0.067, 0.6, 0.067, 0].map((opacity, index) => (
            <stop key={index} offset={index / 4} stopColor="#fff" stopOpacity={opacity} />
          ))}
        </linearGradient>
        <filter id="relief-shadow" x="-20%" y="-20%" width="140%" height="150%" colorInterpolationFilters="sRGB">
          <feDropShadow dx="0" dy="6" stdDeviation="8.5" floodColor="#010305" floodOpacity="0.8" />
        </filter>
      </defs>

      {/* paint-order keeps each outline behind its own fill, so only the outer half shows. */}
      <g transform="translate(38 38)" fillRule="evenodd" strokeLinejoin="round" paintOrder="stroke">
        <use href="#relief-letters" fill="#151819" stroke="#0c0d0f" strokeWidth="3" filter="url(#relief-shadow)" />
        {LAYERS.map(({ x, y, ...paint }, index) => (
          <use key={index} href="#relief-letters" x={x} y={y} {...paint} />
        ))}
        <use href="#relief-letters" fill="url(#relief-face)" stroke="#1c1010" strokeWidth="3.7" />
        <rect x="-20" y="-10" width="820" height="320" fill="url(#relief-shine)" clipPath="url(#relief-clip)" />
      </g>
    </svg>
  );
}
