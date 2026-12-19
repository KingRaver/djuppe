import type { FeaturedWork, GalleryPhoto } from "./projects";

const portrait = [1536, 2048] as const;
const landscape = [2048, 1536] as const;

function photo(
  number: string,
  caption: string,
  [width, height]: readonly [number, number],
  alt: string,
): GalleryPhoto {
  return {
    src: `/images/projects/flowers-${number}.jpg`,
    caption: `${number} / ${caption}`,
    width,
    height,
    alt,
  };
}

export const flowerSections = [
  {
    id: "waterfront",
    title: "Waterfront",
    photos: [
      photo("26", "Above the sea", landscape, "Flowers and dark round forms on stems rise over guests against a golden sea."),
      photo("24", "At sunset", landscape, "Red and pale flowers on tall stems stand above a crowd on a terrace over the sea at sunset."),
    ],
  },
  {
    id: "workbench",
    title: "On the workbench",
    label: "Workbench",
    photos: [
      photo("35", "Layout", landscape, "Red and white flowers on long rods are laid across a workbench."),
      photo("27", "In progress", [1152, 2048], "A white flower with a red centre rests on a wooden board above a patterned rug."),
      photo("19", "Close view", portrait, "Red, white and clear flower heads lie close together on the bench."),
      photo("20", "Assembly", portrait, "Flowers on rods with long leaves are arranged along a tabletop."),
      photo("34", "In hand", portrait, "A hand holds up a dense head of layered red petals."),
    ],
  },
  {
    id: "details",
    title: "Finished flowers",
    label: "Details",
    photos: [
      photo("10", "Floor view", [2048, 1152], "A white flower with a red star centre lies on a concrete floor."),
      photo("21", "Clear", portrait, "Clear petals circle a small red centre against a red textured surface."),
      photo("22", "Three", portrait, "Three red and clear flowers are mounted in a column, casting soft shadows."),
      photo("23", "Red", portrait, "Broad red petals surround a clear inner bloom."),
    ],
  },
] as const;

const [lead, ...details] = flowerSections.flatMap(({ title, photos }) =>
  photos.map((photo) => ({ ...photo, section: title })),
);

export const flowers = {
  slug: "flowers",
  title: "Flowers",
  category: "Installation",
  description: "Red, white and clear petals, from the workbench to a terrace above the sea.",
  layout: "landscape",
  linkLead: true,
  photos: [lead, ...details],
} satisfies FeaturedWork;
