# DJUPPE

Type: guide  
Status: complete  
Last verified: 2026-12-20 at `d3628fe`

Djuppe’s Next.js portfolio brings together work across materials and scales, from folded sculptures to a floating observation tower.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production verification:

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

## Managing content

- Studio copy, contact details, social link, and biography: `data/site.ts`
- Project titles, statements, specifications, and image references: `data/projects.ts`
- Steel and stone gallery sections, captions, and image references: `data/steelAndStone.ts`
- Workshop & fabrication gallery sections, captions, and image references: `data/workshopAndFabrication.ts`
- Flowers gallery sections, captions, and image references: `data/flowers.ts`
- Workshop capabilities: `data/capabilities.ts`

### Homepage and shared links

The homepage opens on the DJUPPE wordmark over the rotating ribbon, with no headline or introduction. The small labels along the bottom are typed in `components/sections/Hero.tsx`.

The large DJUPPE is drawn in `components/sections/HeroWordmark.tsx`, not set from a font, so changing the heading text does not change the artwork. Its size and position are under `.hero-title` and `.hero-wordmark` in `app/globals.css`. Forced colors mode shows the plain word instead.

The browser title and saved app name use `title`, and link previews use `description`.

The homepage share image uses its own headline in `app/opengraph-image.tsx` and the Filament drawing in `app/_brand/filament.ts`. Keep the image alt text in sync in that route and `app/layout.tsx`. Project links use their own titles and images.

## Colors

Named colors and the roles each surface takes are in `app/_palette/palette.ts`. An element picks its surface with `data-surface` and styles itself with the `--surface-*` properties. `npm test` fails when a color is typed anywhere else; `tests/colorAllowlist.ts` lists the permanent exceptions. Every file has moved to the palette. The [palette rollout plan](plans/PALETTE_ROLLOUT.md) records that work and the two passes it left for later.

Visitors choose a palette with the two swatches in the site header, the phone menu and the gallery headers (`components/ui/PaletteSwitch.tsx`). The choice is kept in their browser under `djuppe-palette` and applied before the page first paints (`app/_palette/choice.ts`). A first visit opens on Blue & Limestone. The browser toolbar takes the palette's panel color, and the installed app's manifest uses the default's.

## Replacing project images

The [project image note](guides/project-images.md) lists the file names and data file for each project.

For the photo-led entries in `featuredWorks`, the first photo is the lead. Add the source pixel width, height and alt text for every frame. The gallery preserves the saved aspect ratio and shows the optional `caption` below the photograph. Update the title and description in the same record.

Headings in the landscape layout scale with the text column and wrap between words on the homepage and project page.

### Flowers

The homepage and works register link to `/work/flowers`. Frame 26 is the lead, and `linkLead` makes its homepage image open the gallery. The order of `flowerSections` in `data/flowers.ts` controls the page navigation and viewer sequence. When changing a group, check its grid in `components/sections/Flowers.module.css` and the matching image sizes in `Flowers.tsx`.

### Workshop & fabrication

The homepage and works register link to `/work/workshop-and-fabrication`. Frame 38 opens the gallery. The four groups in `workshopSections` set the section links and the order of all 14 photos in the viewer. Keep the two-digit source numbers in the filenames and captions.

The layout pairs portraits with landscape photos at their original proportions. When changing a group, check its grid in `components/sections/WorkshopAndFabrication.module.css` and the corresponding image sizes in `WorkshopAndFabrication.tsx`. The three gallery pages (Flowers, Steel and stone, and Workshop & fabrication) share section navigation and the photo viewer in `ProjectGallery.tsx`.

### Steel and stone

The gallery keeps the existing `/work/stone-displays` URL. The order of `steelSections` in `data/steelAndStone.ts` controls the page navigation and viewer sequence. Visitors can open any frame, move between photos with the arrow keys, and press Escape to close the viewer. With JavaScript disabled, each photo links directly to the image file.

Frame 55 is the full-resolution lead. The other ten frames use lower-resolution contact sheet copies. Match each replacement to the frame number in its caption, save it in `public/images/projects/`, and update the saved width, height, and file path in `data/steelAndStone.ts`.

### Observation Tower and Quinta Mira Rio

Place optimized files in `public/images/projects/` named `project-slug-01`, `-02`, and so on, then add `src: "/images/projects/project-slug-01.jpg"` to the matching image object in `data/projects.ts`. An image object without `src` shows a plain stand-in with a soft copper light; `variant` only names it in the corner mark. Use descriptive alt text that says what is visible, not “project image.”

Order within a project's `images` array decides where each frame lands, so it is not a free list:

```text
images[0]        full-bleed lead on the detail page, and the home page feature slot
images[1]        small inset beside the title in the page header
images.slice(2)  two-up detail gallery
```

An unpaired final photograph is centered on its own row. Include its saved width and height so the row keeps the photograph's aspect ratio.

Give every frame except the lead a `width`/`height` matching the saved file. That caps its display box under the source's own size so a lower-resolution photograph is never upscaled to fill a slot built for a larger one. **Leave them off the lead**: it runs full-bleed at `82svh`, and a cap there collapses it to a fraction of the viewport.

`datum` draws a survey hairline at the frame's real horizon, as a fraction of the photograph's height. It is only accurate when the display box carries the photograph's own aspect ratio — which is what setting `width`/`height` does. On the uncapped lead the box is wider than most frames, so `object-fit: cover` crops the image vertically by an amount that changes with the viewport and a fixed fraction drifts off the horizon. Omit `datum` there unless the source is wider than the lead box at every size.

Each `<ProjectMedia>` call site passes a `sizes` value for its slot, including paired gallery columns and the full-width row for an unpaired photograph. If you change a layout’s column widths, update that slot’s `sizes` too, or the browser will download the wrong resolution.

## Site address and contact details

The site's address is `site.url` in `data/site.ts`. Page metadata, the sitemap and robots take it from there. The share cards print `DJUPPE.ART` as typed text in the two `opengraph-image.tsx` routes.

Two placeholders are still on the live site and need real values:

- The contact address, `studio@djuppe.example`, in `site.email`.
- The address in the homepage's structured data, `https://djuppe.example`, typed in `app/page.tsx`.
