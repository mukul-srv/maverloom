---
tags: [maverloom, pipeline]
summary: "Step 5: five mockups, round size, GATE.md"
---
# Step 5. The five-mockup gate

**Craft for this step** (in `craft/`; open the one the job needs, then only the section note it links): `TYPOGRAPHY.md`, `COLOUR.md`, `LAYOUT-AND-SPACING.md`, `RESPONSIVE-AND-COMPOSITION.md`, `COPY.md`, `ILLUSTRATION-STYLES.md`, `FAILURE-PATTERNS.md` and `SLOP-GATES.md` (before presenting), and the motion files named in `pipeline/MOTION-DIRECTION.md` section 5.


**No new website or project is implemented until the owner has seen five distinct, fully visual mockup directions and approved one.** The agent never chooses the final direction.

## When it applies

Any new website, app or experiment, at any Brand level. Not for fixing or extending an already-approved project, tokens, docs or tooling. If unsure, run the gate.

## Round size: full or lean

Set by `--lean` or `--full`, then `size:` in `STATE.md`, then `defaultSize` in the config; then lean when the repo already ships a UI (write `existing: yes` in `GATE.md`, and put current-app screenshots in `screenshots/floor*.png`); full otherwise. Write it into `STATE.md` and `GATE.md`. Lean exists so that a small plan can reach a decision; it spends the build where the owner's choice has already narrowed the field.

| Part | Full | Lean |
|---|---|---|
| Research (step 3) | quota for the project's Ambition; up to three scouts | the lean column of the quota (20 listed, 8 opened, 3 studied); one scout; the bar is still written |
| Concept and five briefs (step 4) | one think-tier call | the same. Never cut: it is the cheapest part and decides the rest |
| What is built for the first gate | five mockups, each a browsable page: two defining moments, a working interaction, the motion signature, both widths, reduced-motion state | five **first screens**: one file each, holding the first viewport and the one defining moment below it, at 1440 and 390, with the motion signature working and a reduced-motion state. No further sections, no sub-pages, no second interaction |
| Builders | up to three at once | one worker per first screen, two at once |
| Before the owner sees them | machine checks, then up to two blind-critique passes per mockup, the bar pass at Ambition 2 or 3 | machine checks only (`qa-browser.mjs`, `copy-lint.mjs`). No blind critic yet |
| The compare page | five mockups | five first screens, labelled as first screens, with one line each on what the rest of the page would do |
| After the owner reacts | three syntheses, one refinement, or final (`pipeline/FEEDBACK-LOOP.md`) | the one direction they pick (two if they cannot choose) is **developed** into a full mockup to the full column's standard, with one blind-critique pass and the bar pass; then the feedback loop as usual, with "three" rounds built as two |
| Final build (step 7) and motion (step 8) | critique loop up to two passes | one pass |

What lean never changes: five distinct directions are shown before anything is implemented; the owner chooses; nothing is ranked; the accessibility floor; the honesty rules. A first screen is judged as a first screen: say at the gate that the rest of each page does not exist yet.

For the smallest spend, lean combines with `maverloom models think=sonnet` (`pipeline/ref/WORKERS.md`).

## Steps

0. **Direction, references, research.** `DIRECTION.md` approved (`pipeline/INTAKE.md`); references taken or "none"; `RESEARCH.md` written (`pipeline/RESEARCH.md`).
1. **Story brief** (the story brief (`pipeline/CREATIVE-ENGINE.md`)) and **asset brief** (`pipeline/ASSETS.md`). Facts, assumptions and questions separated. Ask the owner only what blocks the work.
2. **Concept dossier (think tier):** `.maverloom/CONCEPT.md` from `templates/project/CONCEPT.md`, following `pipeline/CREATIVE-ENGINE.md` (principle cards from the research board and the profile, premise/tension, killed obvious metaphors, arc, taste vs need, deviation plan, familiarity check, depth decision, mobile intent, carry-over).
3. **Art direction (think tier).** Write five direction briefs in `DIRECTIONS.md`. They must differ on at least **four of these seven axes** (state the five-row table in `GATE.md`): composition model, type system, palette/temperature, imagery method, interaction model, narrative structure, motion signature. Same layout with a recolour does not count. Each brief also states: **principle used** (card ID), **metaphor**, **deviation** (what it leaves out + one move not in the owner's references, earlier work or the research board; `OUTSIDE-ENVELOPE` label per the Ambition dial), **nearest-reference test** (closest reference + three structural differences), **bar** (which observation in the board's "The bar" it meets or beats, and by what means), **motion signature** (persistent element, set-piece, which of the seven layers it uses at the project's Motion level; `pipeline/MOTION-DIRECTION.md`), and its mobile composition spec (`pipeline/MOBILE-RECOMPOSITION.md`).
4. **Build five mockups (build-tier workers, at most three at a time; lean: five first screens, see "Round size").** Each is a real, browsable page in `.maverloom/mockups/m<N>-<slug>/index.html`, developed far enough to judge the experience:
   - responsive at 1440 and 390 px (screenshots for both),
   - at least **two defining visual moments** per mockup (shown, not described),
   - at least one working interaction that represents its interaction model,
   - its **motion signature working in the first viewport** at the project's Motion level (a still mockup cannot be judged against a moving one), with libraries vendored locally,
   - a reduced-motion state that is a complete page,
   - placeholder content marked as placeholder; no invented claims.
   Mockups follow the profile's invariants (`<profile>/PRINCIPLES.md`) at Brand medium or high, and may adapt everything in `<profile>/PRINCIPLES.md`. A profile character, if there is one, appears at the presence level each direction needs.
5. **Verify and self-correct.** `node scripts/qa-browser.mjs` (screenshots, overflow, focus, reduced motion, stuck reveals, empty visuals) and `node scripts/copy-lint.mjs .maverloom/mockups`; then the critique loop (`pipeline/CRITIQUE-LOOP.md`): each mockup read alone by a blind critic, at most two passes, and at Ambition 2 or 3 the bar pass (each mockup's first viewport read beside a bar reference). Lean: machine checks only. Then `python scripts/gate-check.py .maverloom`.
6. **Present** `.maverloom/compare.html` (all five side by side with screenshots, what each tests, cost, risks) plus a short chat summary. **No ranking and no pick.** Trade-offs only. Then stop.
7. **the owner reacts; the loop routes it** (`pipeline/FEEDBACK-LOOP.md`): three syntheses, one refinement, or straight to final. Record their exact words in `STATE.md` and `GATE.md`.
8. Only when `GATE.md` says `status: approved` may the final build begin (`gate-check.py --implementing` fails otherwise; `pipeline/FINAL-BUILD.md`). A change of direction after approval re-opens the gate for that part.

## `GATE.md` template

```
project: <name>
status: draft | presented | approved | rejected | another-round
round: 1            # later rounds: 2, 3 (three or one mockups, FEEDBACK-LOOP.md)
size: full | lean
brief: <link to brief>
axes_table: <five rows x seven axes>
mockups: m1..m5 (path, one line each)
decision: <the owner's words verbatim>   decided_on: <date>
combine: <elements from which mockups, if any>
notes / open questions: ...
```

## Models

The think tier writes the five briefs and checks distinctness, and never builds. The build tier implements the mockups and reads them as blind critics. The small tier runs the checks and file chores. Tiers and how to change them: `pipeline/ref/WORKERS.md`. No agent judges, scores or ranks directions; the blind critic reads one mockup at a time and only lists gaps.

## What counts as failure

Five variations of one layout; mockups that are only static boards; a rejected idea returning in a later round; hiding a weak direction by omitting it from the compare page; starting implementation on an implied approval.

Related: [[pipeline/CRITIQUE-LOOP]], [[pipeline/FEEDBACK-LOOP]], [[pipeline/ANTI-PATTERNS]]. Up: [[00-Index]]
