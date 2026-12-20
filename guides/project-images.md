# Project image drop zone

Type: guide  
Status: complete  
Last verified: 2026-12-20 at `d3628fe`

Image files go in `public/images/projects/`. Name files `project-slug-01`, `project-slug-02`, and so on, and reference them in `data/projects.ts`.

The `featuredWorks` entries use `photos` with the source width, height and alt text. The first photo leads the project. Later photos appear below it, each at its saved aspect ratio with an optional caption.

Steel and stone uses `stone-displays-01.jpg` for frame 55 and full-resolution `steel-and-stone-NN.jpg` files for the other frames, where `NN` is the contact sheet number. Edit the five groups and saved image dimensions in `data/steelAndStone.ts`.

Workshop & fabrication uses full-resolution `workshop-and-fabrication-NN.jpg` files. Keep the original frame number, including the leading zero for 01 and 02. Set the dimensions, caption and alt text in `data/workshopAndFabrication.ts`.

Sculpture & light keeps the `white-folded-sculpture` slug. It uses full-resolution `white-folded-sculpture-NN.jpg` files, where `01` is the lead and the others are contact sheet numbers. Set the photos and `detailRows` in `data/projects.ts`.

Structure & sound keeps the `illuminated-lattice` slug. It uses full-resolution `illuminated-lattice-NN.jpg` files, where `01` is the lead and the others are contact sheet numbers. Set the photos and `detailRows` in `data/projects.ts`.

Flowers uses full-resolution `flowers-NN.jpg` files. Set the dimensions, caption and alt text in `data/flowers.ts`.

Observation Tower and Quinta Mira Rio use the `images` array. The first image is the full-bleed lead, the second is the title inset, and the rest fill the two-up detail gallery. An unpaired final photograph is centered on its own row. See "Replacing project images" in the root README for the `width`/`height` cap and the `datum` hairline.
