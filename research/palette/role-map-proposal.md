# Palette role map: proposal for R1

Type: research  
Status: complete  
Last verified: 2026-12-20 at `f5d5480`

The role map proposed for R1 and the questions it raised. The operator approved it on 2026-12-20. The approved copy, which governs the build, is in [the palette rollout plan](../../plans/PALETTE_ROLLOUT.md#approved-role-map). The [preview tool](../../scripts/palette-preview/README.md) applies these roles from [`map.mjs`](../../scripts/palette-preview/map.mjs).

> **Correction 2026-12-20 ([documentation audit](../../audits/2026-12-20_DOCS_AUDIT.md) DA-14):** The roles are in [`app/_palette/palette.ts`](../../app/_palette/palette.ts). `map.mjs` holds only the palette names and labels. The original text above is kept as recorded.

## Pairs

| Pair | Blue & Limestone background / text / copper | Slate & Chalk background / text / copper |
|---|---|---|
| Hero | Blue / Limestone / `#F8E2CC` | Slate / Chalk / `#E4A57A` |
| Gallery | Limestone / Slate / `#9A4A26` | Chalk / Slate / `#9A4A26` |
| Panel | Slate / Limestone / `#E4A57A` | Blue / Chalk / `#F8E2CC` |
| Process | Putty / Slate / `#7A3315` | Violet / Chalk / `#F5D6BA` |
| Contact | Lichen / Limestone / `#F5D6BA` | Mist / Slate / `#8C3F1E` |

"Accent" below means the surface's copper.

## Surfaces

The same pair applies in both palettes unless two are listed.

| Surface | Pair |
|---|---|
| Hero | Hero |
| Selected work: wide block | Gallery |
| Selected work: landscape and portrait blocks | Panel |
| Works archive and register | Gallery |
| Archive text panels (Quinta Mira Rio) | Panel |
| Material Intelligence | Panel |
| Process | Process |
| About | Slate in both (A20) |
| Capabilities | Limestone / Chalk (A20) |
| Contact and homepage footer | Contact |
| Mobile menu | Gallery |
| Editorial project pages | Gallery |
| Next project and project footers | Panel |
| Featured detail pages | Panel |
| Gallery pages | Gallery |
| Gallery headers, footers and slate blocks | Panel |
| Both photo viewers | Panel |
| Full-frame viewer backdrop | Panel background, darkened by a fifth |
| 404 | Hero |
| Photo surrounds | Surface background with 8% of its text color |
| Placeholder art (no published work needs it today) | Surface background with a soft copper light |
| Skip link | Gallery |
| Header | R4 designs it. The preview matches its text to the surface underneath as a placeholder. |

## States

| State | Role |
|---|---|
| Body text and links | Text color |
| Secondary text | Text mixed toward the background, at 4.6:1 or better. On Blue it equals the text color. |
| Section labels | Accent |
| Separators | 24% of the text color |
| Control borders (contact link, hero arrow, viewer buttons) | 45% of the text color |
| Focus ring | Accent |
| Hover: register row | 8% text-color fill, plus the existing slide |
| Hover: capability, gallery caption, viewer button | Accent |
| Hover and focus: contact link, hero arrow | Inverted pair |
| Current page in the mobile menu | Accent |
| Active material stage | Text color, accent number and rule, plus the existing shift |
| Active process step | Text color; inactive steps use secondary text |
| Text selection | Inverted pair |
| Scrollbar | Panel color on the gallery background |

## Warm colors (A7)

| Today | Becomes |
|---|---|
| Ember focus ring `#d75b2a` | Accent |
| Line under the header, ember to temper blue | `#E4A57A` into Blue (Blue & Limestone) or Violet (Slate & Chalk) |
| Peach labels on dark panels `#ffb48e` | Accent |
| Rust labels and gallery accent `#8c472d`, `#924425`, `#6d4327` | Accent (`#9A4A26` on the light surfaces) |
| Capability hover and active stage `#e4b18a` | Accent |
| Process curve `#a4452a` | Accent |
| Material Intelligence stage light | Kept, laid over the panel color |
| Contact glow | `#E4A57A`, soft |
| Hero warm light and heat line | `#E4A57A` glow; copper to Limestone to Blue or Violet line |
| Landscape project block corner light | `#E4A57A`, soft |
| Copper wordmark | Kept (A7) |
| Ribbon heat colors (amber, ember, violet, blue) | Kept (see question 5) |

## Questions for the operator (A9)

1. **Photo viewers.** Should they follow the panel color (Slate, then Blue), or stay Slate in both palettes so photographs sit on the same ground? *Answered 2026-12-20:* the two are separate palettes, so each viewer follows its own palette's panel color: Slate in Blue & Limestone, Blue in Slate & Chalk.
2. **Material Intelligence in Slate & Chalk.** Slate, or Blue? *Answered 2026-12-20:* Blue. One palette takes blue where the other takes slate, so this section is Slate in Blue & Limestone and Blue in Slate & Chalk.
3. **404.** Hero pair, or gallery pair? *Answered 2026-12-20:* hero.
4. **Mobile menu.** Gallery pair (light, like today), or hero pair? *Answered 2026-12-20:* gallery, so Limestone in Blue & Limestone and Chalk in Slate & Chalk.
5. **Ribbon.** Keep today's heat colors in both palettes? Violet and blue in the ramp are already palette colors. *Answered 2026-12-20:* keep.
6. **Accents on Blue and Lichen.** Text color, or a pale copper? *Answered 2026-12-20:* pale copper, `#F8E2CC` on Blue (4.55:1) and `#F5D6BA` on Lichen (4.51:1).

## Left for later phases

- The header over scrolling content, and the palette switch (R4).
- The still-first ribbon, which the preview only simulates (R5).
- Hero copy over the bright ribbon, most visible on phones, and muted or accent text on Blue (A13).
