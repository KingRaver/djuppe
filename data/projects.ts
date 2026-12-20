import { flowers } from "./flowers";
import { steelAndStone } from "./steelAndStone";
import { workshopAndFabrication } from "./workshopAndFabrication";

export type ProjectVisual = {
  src?: string;
  alt: string;
  variant: "arc" | "temper" | "fold" | "seam" | "mesh" | "horizon" | "machine";
  /**
   * Where the real horizon sits in this photograph, as a fraction of its
   * height. Set it and the survey datum draws there; omit it and no line is
   * drawn. It has to be per-image — two frames of the same site put the
   * waterline in different places.
   */
  datum?: number;
  datumLabel?: string;
  /** Light suits a datum crossing sky or water; dark suits one crossing ground. */
  datumTone?: "light" | "dark";
  /**
   * The source file's native pixel size. When set, the display box is capped
   * to it so a lower-resolution photograph is never upscaled to fill a slot
   * sized for higher-resolution work.
   */
  width?: number;
  height?: number;
};

// No measured data is published anywhere on this site. `note` carries the
// material character of a work in prose, and deliberately holds no dimensions,
// tolerances, gauges or load figures — those stay in the workshop.
export type Project = {
  slug: string;
  number: string;
  title: string;
  year: string;
  type: string;
  location: string;
  note: string;
  description: string;
  statement: string[];
  fabricationNotes?: string[];
  images: ProjectVisual[];
};

// Add real images as `src: "/images/projects/project-slug-01.webp"`.
// An entry without one shows the palette's stand-in; `variant` only names it in the corner mark.
export const projects: Project[] = [
  {
    slug: "observation-tower",
    number: "W–043",
    title: "Observation Tower",
    year: "2023",
    type: "Floating structure",
    location: "Crato, PT",
    note: "Glass and timber on a moored pontoon, never entirely still.",
    description: "A glazed lookout moored off the shore at Barragem das Nascentes, reached only by water.",
    statement: [
      "There is no high ground at the lagoon. A vantage over it has to be built, and building one on the water means giving up the idea that it will hold still. The tower is moored rather than founded, and it moves whenever the lake does.",
      "The structure is timber: splayed posts standing off a pontoon deck and braced back into it, carrying a glazed shaft the rest of the way up. A flared skirt of glass throws weather clear of the platform below. Nothing above the deck is solid except the frame, so for most of the day the tower reads as a line drawing of itself against the far shore, and after dark, with someone climbing inside it, as the only lit thing on the water.",
    ],
    images: [
      // The lead runs full-bleed at 82svh and is deliberately uncapped: a native
      // size here would cap the display box to half the source and collapse it.
      // Uncapped also means the box is wider than this frame at every desktop
      // size, so `cover` crops it vertically by an amount that changes with the
      // viewport. A datum fraction is fixed and would drift out of the water as
      // the window widens — the waterline is at 0.79 here, but only the frames
      // below can draw it where it actually falls.
      {
        src: "/images/projects/observation-tower-01.jpg",
        alt: "A glazed timber tower on a floating pontoon at dusk, a single figure standing inside it, pine woods dark along the far shore",
        variant: "horizon",
      },
      {
        src: "/images/projects/observation-tower-04.jpg",
        alt: "The same tower before sunrise, mist lying on a dead-calm lake and the whole structure repeated in the reflection",
        variant: "seam",
        datum: 0.59,
        datumLabel: "LAGO",
        width: 1590,
        height: 1058,
      },
      {
        src: "/images/projects/observation-tower-02.jpg",
        alt: "The tower at moonrise, a full moon above it and a crowd gathered along the far shore",
        variant: "fold",
        datum: 0.83,
        datumLabel: "LAGO",
        width: 1594,
        height: 1196,
      },
      {
        src: "/images/projects/observation-tower-03.jpg",
        alt: "The tower silhouetted against a burning sunset, a swimmer's head and shoulders in the foreground water",
        variant: "temper",
        datum: 0.62,
        datumLabel: "LAGO",
        width: 1586,
        height: 1330,
      },
    ],
  },
  {
    slug: "quinta-mira-rio",
    number: "W–042",
    title: "Quinta Mira Rio",
    year: "2026",
    type: "Performance structure",
    location: "Monte da Caparica, PT",
    note: "Timber and steel on an exposed hill, braced against the wind off the water.",
    description: "A stage angled off the river so the sunset falls behind it, in the crowd's line of sight.",
    statement: [
      "The site gave the brief before anyone drew anything: an open slope above the Tagus, wind off the water, and Lisbon sitting on the far bank in full view. Anything built there had to hold its own against that horizon without competing with it. The answer was to angle the stage off the river rather than square it to the view: face the deck and the estuary sits beyond it with the sun going down over the far bank, so the crowd keeps the horizon and the performer works with their back to it.",
      "The canopy is a run of close-set timber over a raised deck, carried on a steel frame that also takes the weight of the rigging. It reads as shelter from below and as structure from the side. In daylight the slats drop a moving grid across the deck; after dark the frame disappears and only the load it carries is visible.",
    ],
    images: [
      {
        src: "/images/projects/quinta-mira-rio-01.jpg",
        alt: "A timber-canopied stage on an open grass hilltop, speakers rigged overhead, with the Tagus estuary and Lisbon on the far bank",
        variant: "horizon",
        datum: 0.95,
        datumLabel: "TAGUS",
        datumTone: "dark",
      },
      {
        src: "/images/projects/quinta-mira-rio-02.jpg",
        alt: "The same stage at sunset, its canopy silhouetted above a dense crowd, low sun burning across the estuary behind it",
        variant: "temper",
        datum: 0.92,
        datumLabel: "TAGUS",
        width: 720,
        height: 385,
      },
      {
        src: "/images/projects/quinta-mira-rio-03.webp",
        alt: "A close view of the Quinta Mira Rio stage with projecting timber canopy slats, hanging speakers and the Tagus behind the deck",
        variant: "horizon",
        width: 2048,
        height: 1536,
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export type GalleryPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type FeaturedWork = {
  slug: string;
  title: string;
  description: string;
  category: string;
  layout: "landscape" | "portrait" | "wide";
  photos: [GalleryPhoto, ...GalleryPhoto[]];
  /** How many detail photographs sit side by side in each row of the project page. */
  detailRows?: number[];
  /** Makes the homepage lead photograph itself a link to the project. */
  linkLead?: boolean;
};

export const featuredWorks: FeaturedWork[] = [
  {
    slug: "white-folded-sculpture",
    title: "Sculpture & light",
    description: "Shadow, glow and reflection, shaped by the room around each piece.",
    category: "Sculpture",
    layout: "landscape",
    photos: [
      {
        src: "/images/projects/white-folded-sculpture-01.jpg",
        alt: "White folded sculpture leaning upward from a rough ochre stone, with a long cast shadow",
        width: 2048,
        height: 1536,
      },
      {
        src: "/images/projects/white-folded-sculpture-07.jpg",
        caption: "07 / Lit frame",
        alt: "A tall black door standing open in a lit frame on a gallery floor",
        width: 1536,
        height: 2048,
      },
      {
        src: "/images/projects/white-folded-sculpture-17.jpg",
        caption: "17 / Silver disc",
        alt: "A large disc covered in crumpled silver foil, standing in front of scaffolding",
        width: 1152,
        height: 2048,
      },
      {
        src: "/images/projects/white-folded-sculpture-37.jpg",
        caption: "37 / Red sign",
        alt: "A tall red illuminated sign lighting the corner of a room",
        width: 1536,
        height: 2048,
      },
      {
        src: "/images/projects/white-folded-sculpture-16.jpg",
        caption: "16 / Orange room",
        alt: "A faceted orange room with framed works on the walls and objects arranged on a tiled floor",
        width: 2048,
        height: 1536,
      },
      {
        src: "/images/projects/white-folded-sculpture-13.jpg",
        caption: "13 / Wall recess",
        alt: "A small lamp stands beside a lit recess in the wall of the faceted room",
        width: 1152,
        height: 2048,
      },
    ],
    detailRows: [3, 2],
  },
  {
    slug: "illuminated-lattice",
    title: "Structure & sound",
    description: "Height, rhythm and resonance, shaped by the setting around each build.",
    category: "Structure",
    layout: "portrait",
    photos: [
      {
        src: "/images/projects/illuminated-lattice-01.jpg",
        alt: "An illuminated lattice rises into the night, with beams above it and trees lit red to one side",
        width: 1536,
        height: 2048,
      },
      {
        src: "/images/projects/illuminated-lattice-31.jpg",
        caption: "31 / Floating cabin",
        alt: "A wooden cabin on a floating deck on a lake, with a crowd along the walkway",
        width: 2048,
        height: 1536,
      },
      {
        src: "/images/projects/illuminated-lattice-33.jpg",
        caption: "33 / Lake at dusk",
        alt: "A tall slatted column stands at the edge of a lake under a clouded sunset sky",
        width: 1536,
        height: 2048,
      },
      {
        src: "/images/projects/illuminated-lattice-12.jpg",
        caption: "12 / Hung speakers",
        alt: "A large wooden speaker cabinet hangs beneath a glazed timber roof",
        width: 1536,
        height: 2048,
      },
      {
        src: "/images/projects/illuminated-lattice-08.jpg",
        caption: "08 / Lights in haze",
        alt: "Small warm lights on thin stems glow in blue haze while people stand around them",
        width: 1200,
        height: 1600,
      },
    ],
    detailRows: [1, 3],
  },
  steelAndStone,
  workshopAndFabrication,
  flowers,
];

export const works = [...featuredWorks, ...projects];

export function getWork(slug: string) {
  return works.find((work) => work.slug === slug);
}
