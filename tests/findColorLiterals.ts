// Finds colors typed into source, for tests/colorLiterals.test.ts (A12).

export type Literal = { literal: string; line: number };

// Every CSS named color. `transparent`, `currentColor` and system colors are not literals.
const NAMED = [
  "aliceblue|antiquewhite|aqua|aquamarine|azure|beige|bisque|black|blanchedalmond|blue|blueviolet|brown|burlywood",
  "cadetblue|chartreuse|chocolate|coral|cornflowerblue|cornsilk|crimson|cyan|darkblue|darkcyan|darkgoldenrod",
  "darkgray|darkgreen|darkgrey|darkkhaki|darkmagenta|darkolivegreen|darkorange|darkorchid|darkred|darksalmon",
  "darkseagreen|darkslateblue|darkslategray|darkslategrey|darkturquoise|darkviolet|deeppink|deepskyblue|dimgray",
  "dimgrey|dodgerblue|firebrick|floralwhite|forestgreen|fuchsia|gainsboro|ghostwhite|gold|goldenrod|gray|green",
  "greenyellow|grey|honeydew|hotpink|indianred|indigo|ivory|khaki|lavender|lavenderblush|lawngreen|lemonchiffon",
  "lightblue|lightcoral|lightcyan|lightgoldenrodyellow|lightgray|lightgreen|lightgrey|lightpink|lightsalmon",
  "lightseagreen|lightskyblue|lightslategray|lightslategrey|lightsteelblue|lightyellow|lime|limegreen|linen",
  "magenta|maroon|mediumaquamarine|mediumblue|mediumorchid|mediumpurple|mediumseagreen|mediumslateblue",
  "mediumspringgreen|mediumturquoise|mediumvioletred|midnightblue|mintcream|mistyrose|moccasin|navajowhite|navy",
  "oldlace|olive|olivedrab|orange|orangered|orchid|palegoldenrod|palegreen|paleturquoise|palevioletred",
  "papayawhip|peachpuff|peru|pink|plum|powderblue|purple|rebeccapurple|red|rosybrown|royalblue|saddlebrown",
  "salmon|sandybrown|seagreen|seashell|sienna|silver|skyblue|slateblue|slategray|slategrey|snow|springgreen",
  "steelblue|tan|teal|thistle|tomato|turquoise|violet|wheat|white|whitesmoke|yellow|yellowgreen",
].join("|");

// A name standing alone, so `var(--white)`, `white-space` and `tan(` do not count.
const NAMED_WORD = new RegExp(`(?<![\\w.-])(?:${NAMED})(?![\\w(-])`, "gi");

// Written the same way in every language: hex (also URL-encoded), color functions, 0x numbers.
const ANYWHERE = [
  /(?<!&)(?:#|%23)(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})(?![\w-])/gi,
  /(?<![\w.-])(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\((?:(?:[^()]|\([^()]*\))*\))?/gi,
  // Lowercase only, so three.js's `new Color(…)` is not read as CSS color().
  /(?<![\w.-])color\((?:(?:[^()]|\([^()]*\))*\))?/g,
  /\b0x[0-9a-f]{6}\b/gi,
];

// Tailwind color utilities, such as `bg-white` or `border-white/40`.
const UTILITY =
  /(?<![\w-])(?:bg|text|border(?:-[trblxy])?|from|via|to|ring|fill|stroke|outline|decoration|divide|shadow|accent|caret|placeholder)-(?:white|black|(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3})(?:\/\d+)?(?![\w-])/g;

// A string that is nothing but a color name, or one given to a property that takes a color.
// Lowercase only for the bare string: a capitalised "Red" is a caption.
const BARE_STRING = new RegExp(`(?<=["'\`])(?:${NAMED})(?=["'\`])`, "g");
const COLOR_PROPERTY =
  /(?:color|background(?:Color|Image)?|fill|stroke|\w+Color|boxShadow|textShadow|border\w*|outline|filter)\s*[:=]\s*\{?\s*(["'`])((?:(?!\1)[^\n])*)\1/g;

// A GLSL color: three channels from 0 to 1 with at least one in between, or anything converted
// from sRGB.
const VECTOR = /(srgbToLinear\(\s*)?vec[34]\(\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)[^()]*\)/g;

const blank = (text: string) => text.replace(/[^\n]/g, " ");

export function findColorLiterals(source: string, file: string): Literal[] {
  const isCss = file.endsWith(".css");
  let text = source.replace(/\/\*[\s\S]*?\*\//g, blank);
  if (!isCss) text = text.replace(/(?<=^|\s)\/\/.*$/gm, blank);

  // Keyed by position, so two patterns matching the same literal count it once.
  const found = new Map<number, string>();
  const add = (pattern: RegExp, from = text, offset = 0) => {
    for (const match of from.matchAll(pattern)) found.set(offset + match.index, match[0]);
  };

  ANYWHERE.forEach((pattern) => add(pattern));
  if (isCss) {
    // Named colors count only in a declaration's value, never in a selector or a quoted string.
    for (const declaration of text.matchAll(/(?<=:)[^;{}]+(?=[;}])/g)) {
      add(NAMED_WORD, declaration[0].replace(/url\((["']?)[\s\S]*?\1\)|(["'])[\s\S]*?\2/g, blank), declaration.index);
    }
  } else {
    add(UTILITY);
    add(BARE_STRING);
    for (const property of text.matchAll(COLOR_PROPERTY)) {
      add(NAMED_WORD, property[2], property.index + property[0].length - property[2].length - 1);
    }
    for (const match of text.matchAll(VECTOR)) {
      const channelValues = match.slice(2, 5).map(Number);
      const isColor = channelValues.every((v) => v <= 1) && (match[1] || channelValues.some((v) => v > 0 && v < 1));
      if (isColor) found.set(match.index, match[0]);
    }
  }

  return [...found]
    .sort(([a], [b]) => a - b)
    .map(([index, literal]) => ({ literal, line: text.slice(0, index).split("\n").length }));
}
