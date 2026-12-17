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
// The procedural `variant` remains available as a loading/fallback treatment.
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
      {
        src: "/images/projects/observation-tower-05.webp",
        alt: "The tower seen through reeds on the shore, silhouetted against clouds and reflected in the reservoir",
        variant: "horizon",
        width: 1536,
        height: 2048,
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
};

export const featuredWorks: FeaturedWork[] = [
  {
    slug: "white-folded-sculpture",
    title: "White folded sculpture",
    description: "A folded white form rises from a rough stone base. Gallery light casts a long shadow across the floor.",
    category: "Sculpture",
    layout: "landscape",
    photos: [
      {
        src: "/images/projects/white-folded-sculpture-01.jpg",
        alt: "White folded sculpture leaning upward from a rough ochre stone, with a long cast shadow",
        width: 2048,
        height: 1536,
      },
    ],
  },
  {
    slug: "illuminated-lattice",
    title: "Illuminated lattice",
    description: "Light traces the structure after dark and continues upward into the night sky.",
    category: "Structure",
    layout: "portrait",
    photos: [
      {
        src: "/images/projects/illuminated-lattice-01.jpg",
        alt: "An illuminated lattice rises into the night, with beams above it and trees lit red to one side",
        width: 1536,
        height: 2048,
      },
    ],
  },
  {
    slug: "stone-displays",
    title: "Stone displays",
    description: "A row of low display units holds stone, objects, and textiles in a room full of people.",
    category: "Display",
    layout: "wide",
    photos: [
      {
        src: "/images/projects/stone-displays-01.jpg",
        alt: "A row of dark metal display units framing large rough stones and supporting objects and textiles",
        width: 2048,
        height: 1152,
      },
    ],
  },
];

export const works = [...featuredWorks, ...projects];

export function getWork(slug: string) {
  return works.find((work) => work.slug === slug);
}
