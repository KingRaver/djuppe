# Project image drop zone

Name files `project-slug-01`, `project-slug-02`, and so on, and reference them in `data/projects.ts`.

The `featuredWorks` entries use `photos` with the source width, height and alt text. The first photo leads the project. Later photos appear below it, each at its saved aspect ratio with an optional caption.

Observation Tower and Quinta Mira Rio use the `images` array. The first image is the full-bleed lead, the second is the title inset, and the rest fill the two-up detail gallery. An unpaired final photograph is centered on its own row. See "Replacing project images" in the root README for the `width`/`height` cap and the `datum` hairline.
