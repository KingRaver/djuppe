import type { FeaturedWork } from "./projects";

// Keep the original frame numbers in the captions. All except 55 currently
// use the review sheet copies, with the dimensions of the saved files.
const displays = [
  {
    src: "/images/projects/stone-displays-01.jpg",
    width: 2048,
    height: 1152,
    caption: "55 / Front view",
    alt: "Three low steel frames surround large pale stones, with objects displayed on top.",
  },
  {
    src: "/images/projects/steel-and-stone-56.webp",
    width: 380,
    height: 214,
    caption: "56 / From above",
    alt: "Textiles and small objects spread across the tops of the three steel units.",
  },
] as const;

const wall = [
  {
    src: "/images/projects/steel-and-stone-53.webp",
    width: 380,
    height: 214,
    caption: "53 / Room view",
    alt: "A steel display rises against the green wall beyond a row of clothes.",
  },
  {
    src: "/images/projects/steel-and-stone-54.webp",
    width: 170,
    height: 302,
    caption: "54 / Detail",
    alt: "Open steel boxes hold small figures and a long patterned textile.",
  },
];

const stands = [
  {
    src: "/images/projects/steel-and-stone-36.webp",
    width: 226,
    height: 302,
    caption: "36 / Profile",
    alt: "A rough wedge of stone projects over a slender steel upright on a paved street.",
  },
  {
    src: "/images/projects/steel-and-stone-46.webp",
    width: 226,
    height: 302,
    caption: "46 / Daylight",
    alt: "Sun falls across a pale block of stone on a dark steel stand.",
  },
  {
    src: "/images/projects/steel-and-stone-49.webp",
    width: 170,
    height: 302,
    caption: "49 / Workshop",
    alt: "The steel upright meets the underside of an irregular stone in the workshop.",
  },
  {
    src: "/images/projects/steel-and-stone-52.webp",
    width: 170,
    height: 302,
    caption: "52 / Object study",
    alt: "A circular brass-coloured object rests on a stone-topped steel pedestal.",
  },
  {
    src: "/images/projects/steel-and-stone-57.webp",
    width: 170,
    height: 302,
    caption: "57 / Window display",
    alt: "A small red bag hangs below the stone top of a stand by a window.",
  },
];

const table = [
  {
    src: "/images/projects/steel-and-stone-50.webp",
    width: 344,
    height: 258,
    caption: "50 / Stone end",
    alt: "A rough slab of stone supports the near end of a thin steel tabletop.",
  },
  {
    src: "/images/projects/steel-and-stone-51.webp",
    width: 301,
    height: 226,
    caption: "51 / Steel end",
    alt: "From the opposite side the steel top folds down to the floor in one plane.",
  },
];

export const steelSections = [
  { id: "displays", title: "Low displays", photos: displays },
  { id: "wall", title: "Wall display", photos: wall },
  { id: "stands", title: "Stone-topped stands", label: "Stands", photos: stands },
  { id: "table", title: "Table", photos: table },
] as const;

const [lead, ...details] = steelSections.flatMap(({ title, photos }) =>
  photos.map((photo) => ({ ...photo, section: title })),
);

export const steelAndStone = {
  slug: "stone-displays",
  title: "Steel and stone",
  category: "Furniture & display",
  description: "Steel frames hold rough stone in a collection of low displays, wall shelves, stands and a table.",
  layout: "wide",
  photos: [lead, ...details],
} satisfies FeaturedWork;
