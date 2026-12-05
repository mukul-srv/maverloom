---
tags: [maverloom, pipeline]
summary: "Steps 2 and 3: references and research"
---
# Steps 2 and 3. References and inspiration research

**Craft for this step** (in `craft/`; open the one the job needs, then only the section note it links): `REFERENCE-STUDY.md` (reading a site or video for structure and intent), `REFERENCE-CAPTURE.md` (stills and recordings), `REFERENCE-TASTE.md` (the design read and the reference board), `MOTION-VOCABULARY.md` (naming an effect you saw), `SCROLLCRAFT-STANDARD.md` (what an approved premium site was held to).

**Why it exists:** you cannot judge what you have not seen. A trained profile describes the owner's taste; it does not describe this project's category, its competitors, or how good the best current work is. A team that has looked at ten sites is impressed by a tidy page; a team that has looked at sixty knows the tidy page is the ordinary one. So research does two jobs, in this order:

1. **Exposure:** look widely enough to know where the bar is (R3, R4).
2. **Principles:** turn the strongest of what was seen into principles the directions can use (R5). References are evidence of a principle, never a visual instruction.

Research is the cheapest place to raise the quality of everything after it. Do not shorten it to get to the mockups sooner.

## R0. References from the owner (optional)

Ask once, in plain chat, at the end of intake. Accept links, screenshots, file paths, site names, or a "feels like" sentence. "None" is complete; do not ask again. The owner can add references at any later point; they go on the board the same way.

For each one given: open it (page, image or recording), record it as `U-<n>` on the board, and ask at most one question if it is unclear what they like about it. A reference from the owner weighs more than anything found, and is still read on the abstraction ladder: take structure and intent, record surface only to avoid copying it. Owner references add to the research below; they never replace it.

## R1. Query plan

Write 8 to 14 queries from `DIRECTION.md` before searching. Cover every lane:

| Lane | Looks for | Share |
|---|---|---|
| Category | the best current sites of this exact kind (A1 + A2) | about a quarter |
| Award level | this year's and last year's winners of any kind whose level of craft the project should be measured against | about a quarter at Ambition 2, a third at Ambition 3 |
| Adjacent | the same job in another medium or industry | about a fifth |
| Far field | print, film titles, games, exhibitions, packaging, editorial: anything with the feel sentence's register | 3 or more refs |
| Motion and technique | how the intended Motion level is built: demos, breakdowns, repos with a live page | 3 or more refs when Motion is 2 or 3 |
| Type and colour | faces and palettes that fit the register, with licences | 2 or more |
| Anti-references | the D2 "must not feel like" answers, found in the wild | 2 |

## R2. Sources

Open primary pages. Many galleries block automated fetches: when a page does not open with a fetch, try `ref-shot.mjs` (a real browser, one page load); when that fails too, keep the search snippet, mark the row `not opened`, and try another source. Never describe a page you did not see. This is reading on the owner's behalf, one page at a time, as a visitor would: never crawl a site, never download in bulk, never go around a login or a paywall, and stay out of paths a site's `robots.txt` closes to everyone.

| Purpose | Where | How to use it |
|---|---|---|
| Award-level web craft | awwwards.com (Sites of the Day, Month and Year; Developer Award; collections by tag), thefwa.com (FWA of the Day and Month), cssdesignawards.com (Website of the Day), webbyawards.com winners, godly.website, siteinspire.com, httpster.net, minimal.gallery, lapa.ninja, land-book.com | Start from the winners lists, not from a search for adjectives. From each listing take the live site's own URL and open that, not the gallery's page about it. Read the jury or editor note when there is one: it says what was judged exceptional |
| Open-source sites with their code | GitHub: `gh search repos --topic portfolio --sort stars`, `--topic awwwards`, `--topic creative-coding`, `--topic threejs`, `--topic webgl`, `--topic gsap`; `gh search repos "<technique>" --sort stars`; awesome lists; the repositories linked from award pages | Take only repos that have a live page (the repo's website field or README link). Open the live page and capture it, then read how the one effect you care about is built. Read the LICENSE before taking any code. Stars measure popularity, not craft: a starred template is still a template |
| Concept shots and identity | dribbble.com (search with `site:dribbble.com/shots <subject>`, and its Popular pages), behance.net (project pages), layers.to, savee.it, are.na, pinterest.com (via `site:pinterest.com` search) | A shot is a picture, not a working page: it was never made to hold real content, a phone width or a keyboard. Take composition, type handling, colour and finish from it. Never take feasibility, and never count a shot as proof that something works |
| Landing pages and product sites | land-book.com, lapa.ninja, onepagelove.com, saaslandingpage.com, darkmodedesign.com | Good for the ordinary version (R4): what everyone in the category does |
| App and product UI flows | mobbin.com, refero.design, pageflows.com (often behind login: use what is public) | Flows and states, for Operate-mode projects |
| Design systems of real products | styles.refero.design (a library of design systems read from product sites: palette with roles, type scale, spacing, components, and a written description of how the site is put together) | Open one style page at a time in a real browser and keep its text: `node scripts/ref-shot.mjs https://styles.refero.design/style/<id> --out .maverloom/research --name R-<n> --text`. Find styles from its front page (Trending, Popular, Newest) the same way. One page load per reference: no crawling, no bulk download, and nothing under its `/api/`, `/extract/` or `/playground/` paths. A plain fetch is refused there; the browser is the route. Good at Brand none or low when a project needs a coherent system, and for seeing how a known product's system is built. Study material like any other reference: nothing is copied |
| Product screens and flows by connector | Refero's MCP server (needs the owner's own Refero subscription) | Optional. Connected only to the research scout, only while it runs: `maverloom mcp add refero <url from their Refero account>` (`SKILL.md`, "Connectors"). Never registered for the whole session |
| Motion technique with source | tympanus.net/codrops, gsap.com/showcase, codepen.io, threejs.org/examples, shadertoy.com, lenis.darkroom.engineering, motion.dev/examples | Capture with `ref-shot.mjs` so the scroll strip shows the sequence |
| Micro-interaction animations | lottiefiles.com, through `scripts/lottie-find.mjs search` | For the technique shortlist: what exists for the states this project has. Sourcing rules are in `pipeline/ASSETS.md` |
| Type | typewolf.com, fontsinuse.com, fonts.google.com, fontshare.com (record the licence) | |
| The reference shelf | `~/.maverloom/shelf/` (R7) | what earlier projects on this machine already opened and studied |
| The owner's own taste (Brand medium or high; at low only the favourites table) | `<profile>/TASTE-PROFILE.md`, `<profile>/TASTE-MODEL.md`, `<profile>/inspiration/` | |

## R3. Three passes: sweep, open, study

Wide and cheap first, then narrow and careful. Each pass has its own worker tier (`pipeline/ref/WORKERS.md`).

| Pass | Who | Does | Output |
|---|---|---|---|
| **1. Sweep** | small tier (`reference-researcher`), one call per two lanes | lists candidates from the winners lists, GitHub searches, shot searches and the shelf: URL, source, date or award, one line on what it is. Opens listing pages only | `research/candidates.md` |
| **2. Open** | build tier (`inspiration-scout`), up to three at once, one or two lanes each | picks from the candidates, opens each live page, captures it with `node scripts/ref-shot.mjs <url> --out .maverloom/research --name R-<n>` (top shot, scroll strip, fonts and libraries found), writes one board row each | rows on the board, shots in `research/` |
| **3. Study** | build tier, the same scouts | a teardown of the strongest (format below), with a `--mobile` capture as well | teardowns on the board |

**How much** depends on the Ambition dial (B4) and the round size (`pipeline/MOCKUP-GATE.md`, "Round size"). These are minimums; a lane that turns up nothing good is searched again with different queries before it is reported empty.

| | Lean round | Ambition 1 | Ambition 2 | Ambition 3 |
|---|---|---|---|---|
| Candidates listed in the sweep | 20 | 30 | 45 | 60 |
| Opened and captured | 8 | 12 | 20 | 30 |
| of those, award winners (Awwwards, FWA, CSS Design Awards, Webby) | 3 | 3 | 6 | 10 |
| of those, open-source sites with a live page | 1 | 2 | 3 | 5 |
| of those, concept shots (Dribbble, Behance) | 2 | 2 | 4 | 6 |
| of those, from outside the project's own category | 3 | 4 | 6 | 8 |
| Studied in depth | 3 | 4 | 6 | 8 |
| Scouts at once | 1 | 2 | 3 | 3 |

Rows taken from the shelf count toward "opened" for up to half of the quota when their capture is less than 90 days old; the rest are opened fresh.

**The teardown** (one per studied reference, eight lines):

```
R-<n> <name> (<award and date, or source>)
First viewport: what it is made of, layer by layer, and what the eye lands on
The moment: the one thing a visitor would describe to someone else; where it sits; what triggers it
Structure: the order of the page as beats, and how sections differ from each other
Type: faces, roles, the largest and smallest sizes, how display type behaves
Motion: trigger, what moves, order, how text behaves (terms from MOTION-DIRECTION.md section 5). Frames cannot show easing or timing: say so
Finish: three small things done here that an ordinary site skips
Cost: what was authored for this site alone (art, footage, 3D, copy), and what is stock or a template
Principle: the transferable idea, with no motif noun in it
```

Screenshots are study material. They stay in `research/` and never ship.

## R4. The bar

Written by the conductor from the teardowns, before any principle or direction. It is what exposure is for, and every later step is measured against it.

```
## The bar
What the best do (5 to 8 observations; each names at least two references that show it):
1. <for example: the first viewport is one authored composition, not a heading over a background> (R-03, R-11)
The ordinary version (five lines): what a competent, unremarkable design for this project looks like. This is what gets built by default, and what an unexposed eye mistakes for good.
Bar references: BAR-1..BAR-5, the captures that best show the level (file paths). Used beside every build from here on.
Where this project can reach the bar, and where it cannot (budget, assets, content): stated plainly.
```

Rules that follow from it:

- **The ordinary version goes on the kill list.** A direction that matches it is not a direction.
- **Every brief says how it clears the bar:** which observation it meets or beats, by what means (`pipeline/CREATIVE-ENGINE.md` E, "Bar test").
- **Nothing is called impressive on its own.** Before a mockup or a final is described as strong, its first viewport is paired with a bar reference (`python scripts/pair-shots.py`), and at Ambition 2 or 3 a blind critic reads the pair (`pipeline/CRITIQUE-LOOP.md`, "The bar pass"). The pairing compares level of craft, never style: the build is not asked to look like the reference.
- **If the bar cannot be reached with what the project has** (no art, no footage, no time), say so to the owner before the mockups, with what would close the gap. Do not quietly aim lower.

## R5. From reference to principle

For the 6 to 10 strongest references write a principle card (format in `pipeline/CREATIVE-ENGINE.md` A). The card fails if its principle line contains a motif noun or if its transfer test rebuilds the source. Then write the synthesis: 5 to 8 principles the directions may draw on, each tied to the cards it came from, and name which of them the profile already contains and which are new to the owner's envelope.

## R6. The board: `.maverloom/RESEARCH.md`

```
# Research board: <project>      date: <yyyy-mm-dd>      direction: DIRECTION.md      ambition: <1-3>      size: <full | lean>

## From the owner (R0)
| ID | Reference | What they like about it (their words or "not said") | Structure | Intent |

## Found
| ID | URL | Lane | Source and award | Opened? | What it is | Structure (rung 2) | Intent (rung 3) | Motion notes | Shot |

## Counts (against the quota in pipeline/RESEARCH.md R3)
candidates <n> | opened <n> | award winners <n> | open-source with live page <n> | concept shots <n> | outside category <n> | studied <n> | from the shelf <n>

## Teardowns
R-<n> ... (format: R3)

## The bar
(format: R4)

## Principle cards
P-<project>-<n> ... (format: CREATIVE-ENGINE.md A)

## Synthesis
1. <principle> (cards: ...; already in the profile? yes/no)

## Technique shortlist
| Effect or method | Seen in | Library | Read in craft/ (MOTION-DIRECTION.md section 5) | Licence note |

## Kill list
The ordinary version (R4), anti-references, and the motifs to avoid (from D2 and from over-used moves on the board).

## Gaps and honesty
Not opened: <ids>. Quota not met: <which row, why>. Could not find: <...>. Blocked sources: <...>.
```

Tell the owner what was found in six lines: the counts, the bar in two sentences, and the five strongest links. Then continue to the concept. This is a report, not a gate: they can redirect at any time, and the board is updated when they do.

## R7. The reference shelf

`~/.maverloom/shelf/<category>.md` (categories are the A1 answers plus `motion` and `type`). After each project's research, append the opened rows and the teardowns: URL, date opened, source and award, what it is, the teardown if one was written, the path of the capture. The next project reads the shelf for its category in the sweep, so exposure builds up across projects on this machine.

The shelf holds what the web's best work looked like on a date. It is never the owner's taste, is never read into a profile, and is not project data: nothing from a project's brief or content is written to it. Rows older than a year are dropped when the file is next written.

## Rules

- Nothing on the board is copied: no layout traced, no art, copy, or brand asset reused. Code from a repo or pen is used only under a licence that allows it, recorded in the technique shortlist and the project's `ATTRIBUTION.md`.
- External trends are never recorded as the owner's taste. Only their own references and reactions update the profile.
- Every row says whether it was opened or is a search snippet, and carries its date.
- A quota that was not met is reported as not met, with the reason. Never pad the board with pages that were not opened.
- Research that will not change a decision is skipped: an existing approved project or a small change does not need a board.

Related: [[pipeline/INTAKE]], [[pipeline/CREATIVE-ENGINE]]. Up: [[00-Index]]
