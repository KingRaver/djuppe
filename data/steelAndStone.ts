import type { FeaturedWork } from "./projects";

// Keep the original frame numbers in the captions, with the dimensions of the
// saved files.
const displays = [
  {
    src: "/images/projects/stone-displays-01.jpg",
    width: 2048,
    height: 1152,
    caption: "55 / Front view",
    alt: "Three low steel frames surround large pale stones, with objects displayed on top.",
  },
  {
    src: "/images/projects/steel-and-stone-56.jpg",
    width: 2048,
    height: 1152,
    caption: "56 / From above",
    alt: "Textiles and small objects spread across the tops of the three steel units.",
  },
] as const;

const wall = [
  {
    src: "/images/projects/steel-and-stone-53.jpg",
    width: 2048,
    height: 1152,
    caption: "53 / Room view",
    alt: "A steel display rises against the green wall beyond a row of clothes.",
  },
  {
    src: "/images/projects/steel-and-stone-54.jpg",
    width: 1152,
    height: 2048,
    caption: "54 / Detail",
    alt: "Open steel boxes hold small figures and a long patterned textile.",
  },
];

const stands = [
  {
    src: "/images/projects/steel-and-stone-36.jpg",
    width: 1536,
    height: 2048,
    caption: "36 / Profile",
    alt: "A rough wedge of stone projects over a slender steel upright on a paved street.",
  },
  {
    src: "/images/projects/steel-and-stone-46.jpg",
    width: 1536,
    height: 2048,
    caption: "46 / Daylight",
    alt: "Sun falls across a pale block of stone on a dark steel stand.",
  },
  {
    src: "/images/projects/steel-and-stone-49.jpg",
    width: 1152,
    height: 2048,
    caption: "49 / Workshop",
    alt: "The steel upright meets the underside of an irregular stone in the workshop.",
  },
  {
    src: "/images/projects/steel-and-stone-52.jpg",
    width: 1152,
    height: 2048,
    caption: "52 / Object study",
    alt: "A circular brass-coloured object rests on a stone-topped steel pedestal.",
  },
  {
    src: "/images/projects/steel-and-stone-57.jpg",
    width: 1152,
    height: 2048,
    caption: "57 / Window display",
    alt: "A small red bag hangs below the stone top of a stand by a window.",
  },
];

const table = [
  {
    src: "/images/projects/steel-and-stone-50.jpg",
    width: 2048,
    height: 1536,
    caption: "50 / Stone end",
    alt: "A rough slab of stone supports the near end of a thin steel tabletop.",
  },
  {
    src: "/images/projects/steel-and-stone-51.jpg",
    width: 2048,
    height: 1536,
    caption: "51 / Steel end",
    alt: "From the opposite side the steel top folds down to the floor in one plane.",
  },
];

const rail = [
  {
    src: "/images/projects/steel-and-stone-03.jpg",
    width: 2048,
    height: 1536,
    caption: "03 / Table",
    alt: "A narrow table with a tread-plate top on a metal base with wheels, standing outdoors.",
  },
  {
    src: "/images/projects/steel-and-stone-04.jpg",
    width: 2048,
    height: 1536,
    caption: "04 / Courtyard",
    alt: "Metal tables and frames on wheels set out in a paved courtyard below an outside staircase.",
  },
  {
    src: "/images/projects/steel-and-stone-05.jpg",
    width: 1536,
    height: 2048,
    caption: "05 / Handrail",
    alt: "A black handrail with a sharp bend runs down the white wall of a staircase.",
  },
];

export const steelSections = [
  { id: "displays", title: "Low displays", photos: displays },
  { id: "wall", title: "Wall display", photos: wall },
  { id: "stands", title: "Stone-topped stands", label: "Stands", photos: stands },
  { id: "table", title: "Table", photos: table },
  { id: "rail", title: "Tables and handrail", label: "Handrail", photos: rail },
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
