# Steps 2 and 3. References and inspiration research

**Craft for this step** (in `craft/`; open the one the job needs, read the section, not the file): `REFERENCE-STUDY.md` (reading a site or video for structure and intent), `REFERENCE-CAPTURE.md` (stills and recordings), `REFERENCE-TASTE.md` (the design read and the reference board), `MOTION-VOCABULARY.md` (naming an effect you saw).


**Why it exists:** a trained profile describes the owner's taste; it does not describe this project's category, its competitors, or what current craft looks like. Five mockups built from the profile alone are five recombinations of it. Research widens the pool, and the creative engine (`pipeline/CREATIVE-ENGINE.md`) then turns what was found into principles. References are evidence of a principle, never a visual instruction.

## R0. References from the owner (optional)

Ask once, in plain chat, at the end of intake. Accept links, screenshots, file paths, site names, or a "feels like" sentence. "None" is complete; do not ask again.

For each one given: open it (page, image or recording), record it as `U-<n>` in the board, and ask at most one question if it is unclear what they like about it. A reference from the owner weighs more than anything found, and is still read on the abstraction ladder: take structure and intent, record surface only to avoid copying it.

## R1. Query plan

Write 8 to 14 queries from `DIRECTION.md` before searching. Cover every lane:

| Lane | Looks for | Share |
|---|---|---|
| Category | the best current sites of this exact kind (A1 + A2) | about a quarter |
| Adjacent | the same job in another medium or industry | about a quarter |
| Far field | print, film titles, games, exhibitions, packaging, editorial: anything with the feel sentence's register | 3 or more refs |
| Motion and technique | how the intended Motion level is built: demos, breakdowns, repos | 3 or more refs when Motion is 2 or 3 |
| Type and colour | faces and palettes that fit the register, with licences | 2 or more |
| Anti-references | the D2 "must not feel like" answers, found in the wild | 2 |

## R2. Sources

Open primary pages. Many galleries block automated fetches: when a page does not open, use the search snippet, mark the row `not opened`, and try another source. Never describe a page you did not see.

| Purpose | Where |
|---|---|
| Award-level web craft | awwwards.com (Sites of the Day, collections by tag), thefwa.com, cssdesignawards.com, godly.website, siteinspire.com, httpster.net, minimal.gallery |
| Landing pages and product sites | land-book.com, lapa.ninja, onepagelove.com, saaslandingpage.com, darkmodedesign.com |
| App and product UI flows | mobbin.com, refero.design, pageflows.com (often behind login: use what is public) |
| Visual boards and identity | pinterest.com (via `site:pinterest.com` search), behance.net, dribbble.com, are.na, savee.it |
| Motion technique with source | tympanus.net/codrops, gsap.com/showcase, codepen.io, threejs.org/examples, shadertoy.com, lenis.darkroom.engineering, motion.dev/examples |
| Code and licences | GitHub: `gh search repos "<technique>" --sort stars`, topic pages, awesome lists. Read the LICENSE before taking any code |
| Type | typewolf.com, fontsinuse.com, fonts.google.com, fontshare.com (record the licence) |
| The owner's own taste (Brand medium or high; at low only the favourites table) | `<profile>/TASTE-PROFILE.md`, `<profile>/TASTE-MODEL.md`, `<profile>/inspiration/` |

## R3. Sweep and capture

1. Run the lanes in parallel with up to three `inspiration-scout` workers (category + adjacent; motion + technique + GitHub; far field + type + anti-references). One worker for a small project.
2. Quota for the board: 12 to 20 references actually opened, from at least 3 source types, at least 4 from outside the project's own category.
3. Capture what matters with `node scripts/ref-shot.mjs <url> --out .maverloom/research --name R-<n>`: a top-of-page shot plus frames down the scroll, so motion references can be read as a sequence. Screenshots are study material. They stay in `research/` and never ship.
4. Motion references: describe trigger, what moves, order, and how text behaves, using the terms in `pipeline/MOTION-DIRECTION.md` section 5. Frames cannot show easing or timing; say so instead of guessing.

## R4. From reference to principle

For the 6 to 10 strongest references write a principle card (format in `pipeline/CREATIVE-ENGINE.md` A). The card fails if its principle line contains a motif noun or if its transfer test rebuilds the source. Then write the synthesis: 5 to 8 principles the directions may draw on, each tied to the cards it came from, and name which of them the profile already contains and which are new to the owner's envelope.

## R5. The board: `.maverloom/RESEARCH.md`

```
# Research board: <project>      date: <yyyy-mm-dd>      direction: DIRECTION.md

## From the owner (R0)
| ID | Reference | What they like about it (their words or "not said") | Structure | Intent |

## Found
| ID | URL | Lane | Opened? | What it is | Structure (rung 2) | Intent (rung 3) | Motion notes | Shot |

## Principle cards
P-<project>-<n> ... (format: CREATIVE-ENGINE.md A)

## Synthesis
1. <principle> (cards: ...; already in the profile? yes/no)

## Technique shortlist
| Effect or method | Seen in | Library | Skill to load (MOTION-DIRECTION.md section 5) | Licence note |

## Kill list
Anti-references and the motifs to avoid (from D2 and from over-used moves on the board).

## Gaps and honesty
Not opened: <ids>. Could not find: <...>. Blocked sources: <...>.
```

Tell the owner what was found in five lines with the six strongest links, then continue to the concept. This is a report, not a gate: they can redirect at any time, and the board is updated when they do.

## Rules

- Nothing on the board is copied: no layout traced, no art, copy, or brand asset reused. Code from a repo or pen is used only under a licence that allows it, recorded in the technique shortlist and the project's `ATTRIBUTION.md`.
- External trends are never recorded as the owner's taste. Only their own references and reactions update the profile.
- Log every source in `the Sources table of `.maverloom/RESEARCH.md`` (URL, date, opened or snippet).
- Research that will not change a decision is skipped: an existing approved project or a small change does not need a board.
