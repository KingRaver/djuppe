# Project image drop zone

Name files `project-slug-01`, `project-slug-02`, and so on, and reference each from `data/projects.ts`; the reusable `ProjectMedia` component will switch from its procedural study to `next/image` automatically.

The first item in a project's `images` array is the full-bleed lead, the second is the inset beside the title, and the rest fill the two-up detail gallery. An unpaired final photograph is centered on its own row. See "Replacing project images" in the root README for the `width`/`height` cap and the `datum` hairline.
