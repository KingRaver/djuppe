# DOCS_REORG — documentation organization plan

Type: plan  
Status: complete-with-open-items (live placeholder contact address and structured-data URL have no plan yet; Instagram account unconfirmed)  
Last verified: 2026-12-20 at `060ee24`, in production  
Completed: 2026-12-20 at `060ee24`  
Source audit: [audits/2026-12-20_DOCS_AUDIT.md](../audits/2026-12-20_DOCS_AUDIT.md)

**Goal:** Make every document's job clear from where it lives and what its header says.

**Scope:** The location, labeling and accuracy of documentation. Code, content and operator findings are listed under [Needs its own plan](#needs-its-own-plan).

## Agreed decisions

| # | Date | Decision |
|---|---|---|
| A1 | 2026-12-20 | Nothing is deleted or archived. Every file is labeled or listed here as staying without a header. |
| A2 | 2026-12-20 | Status is shown by a header in each file, not by sub-folders. Each plan owns its own progress. |
| A3 | 2026-12-20 | Guides are corrected in place. Plans, audits and research keep their recorded text, with dated notes citing the finding. |
| A4 | 2026-12-20 | The image note moves to `guides/project-images.md`, off the live site (Q1). |
| A5 | 2026-12-20 | `PLAN.md` moves to `plans/SITE_BUILD.md` (Q2). |
| A6 | 2026-12-20 | Content instructions stay in the README only. Nothing is extracted (Q3). |
| A7 | 2026-12-20 | One pull request, with a separate commit for each phase (Q4). |
| A8 | 2026-12-20 | The README links to the image note, which moved away from the images. |

## Folder purposes

| Folder | Holds | Question it answers | State |
|---|---|---|---|
| `plans/` | Plans, open or closed | What is being built, and what was | Exists |
| `audits/` | Findings with evidence, as found | What was found wrong, and when | Exists |
| `research/` | Studies, drafts and mockups | What was looked at | Exists |
| `guides/` | Setup and content instructions | How do I run or change it | New |

`specs/`, `decisions/` and `incidents/` are not created, since they would be empty. Palette decisions stay in the rollout plan's table. Each folder has a `README.md` index.

## Label header

```
Type: plan | audit | guide | spec | decision | research | incident
Status: open | complete | complete-with-open-items (<what>) | superseded-by <path>
Last verified: YYYY-MM-DD at `<short sha>`
```

## Constraints

Checked at `d3628fe`.

1. `AGENTS.md` holds a block that `next dev` writes and re-adds, and `CLAUDE.md` imports it. Both stay at the root without headers.
2. `assets/fonts/README.md` and `scripts/palette-preview/README.md` describe the files beside them. They stay.
3. Code comments cite `plans/PALETTE_ROLLOUT.md`. That path does not change.
4. No code reads a document at runtime, and there is no CI, `CODEOWNERS` or hashed content citing one.

## File mapping

Approved 2026-12-20 (R0). `label` adds a header in place, `move` is `git mv` then label, `stays` gets no header.

| File | Type | Status | Action |
|---|---|---|---|
| `README.md` | guide | complete | label |
| `CHANGELOG.md` | — | — | stays |
| `AGENTS.md`, `CLAUDE.md` | — | — | stays (constraint 1) |
| `PLAN.md` → `plans/SITE_BUILD.md` | plan | complete | move (A5) |
| `public/images/projects/README.md` → `guides/project-images.md` | guide | complete | move (A4) |
| `assets/fonts/README.md` | guide | complete | label |
| `scripts/palette-preview/README.md` | guide | complete | already labeled, status changes in R5 |
| `plans/PALETTE_ROLLOUT.md`, `plans/README.md`, this plan | as headed | as headed | already labeled |
| `audits/` (three files) | as headed | as headed | already labeled |
| `research/README.md`, `research/palette/role-map-proposal.md` | as headed | complete | already labeled |

Not documentation, untouched: the HTML mockups and captures in `research/`, font files and images.

**New files:** `guides/README.md`, an index (R1). No content is extracted (A6).

## Phases

Each phase has four gates: **Moves/Writes** done, **References** updated or recorded as frozen, **Tests** (`npm run lint`, `npm run typecheck`, `npm test`) green, and **Docs** (changelog entry, this file updated).

### [x] R0 — Adopt this plan

- [x] Operator answers Q1–Q4.
  - Verified: 2026-12-20. All four answered, recorded as A4–A7.
- [x] Operator approves the file mapping.
  - Verified: 2026-12-20. Operator: "approved, start the first phase".

### [x] R1 — Folders and indexes

- [x] Create `guides/README.md`.
  - Verified: 2026-12-20. Index added, naming what R3 brings and the three guides that stay elsewhere. `plans/README.md` gained a "Frozen references" placeholder for R3. 127 relative links checked, with only the DA-15 link broken (C-08). `npm run lint` and `npm run typecheck` exited 0, and `npm test` passed 45 of 45. Changelog entry added.

### [x] R2 — Label in place

- [x] Add headers to `README.md` and `assets/fonts/README.md`, with no other edits.
  - Verified: 2026-12-20. `git diff --numstat` showed 4 insertions and 0 deletions for each file. `npm run lint` and `npm run typecheck` exited 0, and `npm test` passed 45 of 45. Changelog entry extended. Both files still hold the stale text that C-01 to C-05 correct in R5.

### [x] R3 — Moves

- [x] `git mv` the two files in one commit and label them at their new paths.
  - Verified: 2026-12-20. Git reports both as renames. The image note also gained "Image files go in `public/images/projects/`", since its old location had said that for it.
- [x] Update the link targets in `plans/README.md` and `plans/PALETTE_ROLLOUT.md`, and the links inside the moved files.
  - Verified: 2026-12-20. Both targets updated. The moved files hold no links. `guides/README.md` now lists the image note.
- [x] Leave recorded text as written, and list it under "Frozen references" in `plans/README.md`.
  - Verified: 2026-12-20. Listed the rollout plan, the documentation audit and this plan. The changelog cited neither old path.
- [x] Sweep for both old paths.
  - Verified: 2026-12-20. `git grep` found old paths only in the three listed records. No Markdown file is left under `public/`. 130 relative links checked, with only the DA-15 link broken (C-08). `npm run lint` and `npm run typecheck` exited 0, and `npm test` passed 45 of 45. Changelog entry extended.

The check that the old image note URL is gone needs a release, and is listed under R6.

### [x] R4 — Extract durable content

- [x] Nothing to extract (A6). Record that here when R3 lands.
  - Verified: 2026-12-20. No content was copied and no file was written for this phase.

### [x] R5 — Content corrections

- [x] **C-01** `README.md`: replace the homepage headline and `.hero-copy` instructions with what the code does. (DA-06)
- [x] **C-02** `README.md`: replace the before-launch paragraph with where the domain and contact details are set, naming what is still a placeholder. (DA-07)
- [x] **C-03** `README.md`: state that the palette migration is finished. (DA-08)
- [x] **C-04** `README.md`: three galleries share `ProjectGallery.tsx`. (DA-09)
- [x] **C-05** `assets/fonts/README.md`: name both share-image routes. (DA-10)
- [x] **C-06** `scripts/palette-preview/README.md`: mark it complete, describe release verification and add `START=viewer`. (DA-13)
- [x] **C-07** Dated notes on the role map proposal and the rollout plan: roles are in `palette.ts`. (DA-14)
- [x] **C-08** Dated note on the palette audit: `ForgeFallback.tsx` was removed. (DA-15)
- [x] **C-09** Dated note on the build plan: what the palette rollout replaced. (DA-12)
- [x] **C-10** `README.md`: link to `guides/project-images.md`. (A8)
  - Verified: 2026-12-20, C-01 to C-10. Each new statement was checked against the code at `d3628fe`, and `origin/main` had not moved. The dated notes leave the recorded text as it was. 142 relative links checked: the only missing target is the removed file in the palette audit, now noted under DA-15. `npm run lint` and `npm run typecheck` exited 0, and `npm test` passed 45 of 45. Changelog entry extended. The preview scripts were not run.

### [x] R6 — Keeping it current

- [x] Update `Last verified` whenever a document's claims are checked again.
  - Verified: 2026-12-20. All 14 labeled documents carry `Type`, `Status` and `Last verified`. This plan and the plans index were updated at closing. This is a standing rule for later changes.
- [x] Record progress only in the plan that owns it.
  - Verified: 2026-12-20. The plans index copies each plan's header status and holds no progress summaries. This is a standing rule for later changes.
- [x] After release, confirm `https://djuppe.art/images/projects/README.md` returns 404. (DA-11)
  - Verified: 2026-12-20. PR #39 merged as `060ee24`, and the production deployment of that commit succeeded. The old address returned 404, while the homepage and `/images/projects/flowers-26.jpg` returned 200.

## Audit coverage

| Finding | Handled by |
|---|---|
| DA-06 | C-01 |
| DA-07 | C-02, and the placeholders need their own plan |
| DA-08 | C-03 |
| DA-09 | C-04 |
| DA-10 | C-05 |
| DA-11 | R3 move (A4), C-10 |
| DA-12 | C-09 |
| DA-13 | C-06 |
| DA-14 | C-07 |
| DA-15 | C-08 |

## Open questions

None. Q1–Q4 were answered on 2026-12-20 (A4–A7).

## Needs its own plan

**Code and content**

- Replace the placeholder contact address `studio@djuppe.example` (`data/site.ts:11`). It is live. (DA-07)
- Use `site.url` in the homepage structured data (`app/page.tsx:16`). (DA-07)

**Operator actions**

- Confirm that `instagram.com/djuppe` is the studio's account. This audit did not check who holds it.
