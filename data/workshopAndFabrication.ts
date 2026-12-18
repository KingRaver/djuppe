import type { FeaturedWork, GalleryPhoto } from "./projects";

const tall = [1152, 2048] as const;
const portrait = [1536, 2048] as const;
const landscape = [2048, 1536] as const;
const wide = [2048, 1152] as const;

function photo(
  number: string,
  caption: string,
  [width, height]: readonly [number, number],
  alt: string,
): GalleryPhoto {
  return {
    src: `/images/projects/workshop-and-fabrication-${number}.jpg`,
    caption: `${number} / ${caption}`,
    width,
    height,
    alt,
  };
}

export const workshopSections = [
  {
    id: "forming",
    label: "Forming",
    title: "Forming & surface",
    photos: [
      photo("38", "Bench", tall, "Folded metal sections fan out across a wooden bench."),
      photo("39", "End view", tall, "A hand holds the folded sheet end-on to show the angles of the bends."),
      photo("40", "Profile", tall, "A long folded edge seen from the side above the bench."),
      photo("43", "In sunlight", landscape, "A hand casts a shadow across a metal sheet outdoors."),
    ],
  },
  {
    id: "stands",
    label: "Stands",
    title: "Stands & plates",
    photos: [
      photo("30", "Uprights", tall, "Two dark metal uprights on the bench."),
      photo("29", "Pair", tall, "Two black stands with square tops and splayed feet."),
      photo("32", "Drilled plates", wide, "Two square plates with drilled holes lie on the workbench."),
      photo("42", "Outdoor row", wide, "A row of bare metal stands casts shadows against a wall."),
    ],
  },
  {
    id: "enclosures",
    label: "Enclosures",
    title: "Enclosures & components",
    photos: [
      photo("48", "Nested forms", portrait, "A smaller box sits inside the open face of a larger enclosure."),
      photo("47", "Detail", portrait, "Close view of the gap between the two boxes."),
      photo("41", "Components", landscape, "Metal panels lean between a stand and an open cube."),
    ],
  },
  {
    id: "objects",
    label: "Objects",
    title: "Workshop objects",
    photos: [
      photo("18", "Open boxes", wide, "Open metal boxes arranged in rows on the workshop floor."),
      photo("01", "Cart", tall, "Dark metal cart with two shelves and casters."),
      photo("02", "Moss", landscape, "A rectangular form covered in bright green moss."),
    ],
  },
] as const;

const [lead, ...details] = workshopSections.flatMap(({ title, photos }) =>
  photos.map((photo) => ({ ...photo, section: title })),
);

export const workshopAndFabrication = {
  slug: "workshop-and-fabrication",
  title: "Workshop & fabrication",
  category: "Process",
  description: "Folded sheets, drilled plates and nested boxes, photographed on the workbench and in daylight.",
  layout: "portrait",
  photos: [lead, ...details],
} satisfies FeaturedWork;
