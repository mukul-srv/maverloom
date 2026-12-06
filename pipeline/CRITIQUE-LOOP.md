---
tags: [maverloom, pipeline]
summary: "Self-correction before showing: blind critique"
---
# The critique loop

**Craft for this step** (in `craft/`; open the one the job needs, then only the section note it links): `ITERATION-AND-CRITIQUE.md` (fresh-context critics, shot presets, the rounds ledger), `CRITIQUE.md` and `CRITIQUE-FIVE-DIMENSIONS.md` (what a reader should look for), `VERIFY-AND-ITERATE.md`.

A short, bounded round of self-correction that runs after something is built and before the owner sees it. It finds gaps; it never chooses a direction. Used at step 5 (each mockup), step 6 (each new mockup), step 7 (the final, per screen) and step 8 (motion).

## Why it exists

The person who built a page reads their intention into it. A reader with no history sees only the page. So the gaps are found by a fresh reader, the fixes are made by the builder, and the owner still makes every decision about direction.

## The loop

| # | Do | Rule |
|---|---|---|
| 1 | **Capture fixed shots.** `node scripts/qa-browser.mjs ... --shots .maverloom/shots.json --label r<round>-c<pass>` | Same page, viewport and scroll position every pass (`shots.json`: one hero, one mid-page, one closing shot per page, at 1440 and 390). Nothing is compared across different framings |
| 2 | **Run the machine checks first.** QA, `copy-lint.mjs`, and for the final `device-check.mjs --emulate` | Fix every failure before spending a critic on it |
| 3 | **Blind critique.** One `blind-critic` agent per mockup or screen. It gets the shots and the rubric below. Nothing else: no brief, no code, no concept, no opinion from you | It returns at most three gaps per shot: where (region), what is wrong, what to change. No scores, no ranking, no comparison between mockups |
| 4 | **Triage.** Keep a gap only if it serves the brief in `DIRECTIONS.md`. A critic who has not read the concept will sometimes ask for the generic version; refuse those and write one line saying why | Locked items in `STATE.md` are never undone by a critic |
| 5 | **Fix, then re-capture** with the next label and pair the shots: `python scripts/pair-shots.py --dirs shots/r1-c1 shots/r1-c2 --out ...` | If a fix made any shot worse, revert it. A broken build is a failed pass |
| 6 | **Stop after two passes**, or sooner if a pass returns nothing you keep | Never a third pass. What is still open goes in the report under "Known gaps" |

Two passes is the ceiling at every step. On a lean project (`pipeline/MOCKUP-GATE.md`, "Round size") the first screens at the first gate get machine checks only, and every later use of the loop is one pass. The loop does not run on the owner's time: it never replaces a gate, never delays one for more than those two passes, and never talks itself into "one more round".

## The rubric the critic gets

First, before the rubric, the critic answers one question per screen: **"Without being told, what is this screen for, and what would you press first?"** If it cannot answer, or answers wrongly, that is the first gap, ahead of everything else. A screen can be tidy and still not be understood.

Then seven things, each judged from the shots alone:

1. **Focal point.** Is there one, in each viewport? What competes with it?
2. **Hierarchy.** Can the three most important things be read in order in three seconds?
3. **Type.** Sizes, measure, rhythm, wrapping. Anything cramped, orphaned, or the same size as its neighbour when it should not be.
4. **Space and alignment.** Edges that nearly align, gaps that vary without reason, sections that are mostly empty or crowded.
5. **Colour and contrast.** Text that is hard to read, an accent used so often it stops being one.
6. **Finish.** Anything that looks unfinished, stock, default or generated: placeholder-like imagery, a control with no styling, a detail that stops halfway.
7. **Phone.** At 390: anything shrunk instead of recomposed, clipped, or too small to tap.

At Ambition 3 (a showpiece), add: **"What is the one moment here you would describe to someone else?"** "Nothing" is a gap, and the most important one: clean and pleasant is not the bar for a showpiece.

For motion (step 8) the critic gets frame strips instead of stills and three more questions: does anything move without a reason, does anything hide content the visitor is waiting for, does anything feel slow on the second viewing.

## The bar pass

Run at Ambition 2 or 3, once per mockup or final screen, after the passes above and before the owner sees it. It exists because a reader who has only seen this build has nothing to measure it against.

1. Pair the build's first viewport with one bar reference from the research board (`BAR-1..`, `pipeline/RESEARCH.md` R4), choosing the one nearest in kind, not in look: `python scripts/pair-shots.py --out .maverloom/screenshots/bar-m3.png research/BAR-2_top.png screenshots/shots/r1-c2/m3-hero.png`. Do the same at 390.
2. A fresh `blind-critic` gets the two pairs and this, and nothing else: "The left image is a published, award-level page. The right is a draft of a different project. Do not ask the draft to look like the left one. Name up to three places where the draft is at a lower level of craft: composition of the first viewport, how much was authored and how much is default, type handling, depth and finish. For each: where, what the gap in level is, what would close it."
3. Triage as usual. A gap that asks for the reference's style is refused. A gap in level is kept, and if it cannot be closed with what the project has (no art, no footage), it goes to the owner as a known gap with what would close it.

The bar pass still does not rank the five directions against each other, and its result is never reported as a score.

## What the critic must not be given, or asked

- Not the other mockups. Each direction is read alone, so nothing is ranked. (The one image from outside that a critic may see is a bar reference, in the bar pass.)
- Not your own assessment. It anchors the reader.
- Not "is this good?" or "score this". Ask only for gaps.

## What the loop cannot tell you

A blind critic judges clarity, hierarchy and finish from stills. It does not feel awe, and it cannot tell whether an unfamiliar interaction will be understood in use. A design that passes the loop can still be "nice, but not impressive", or tidy and confusing. The two questions above and the bar pass narrow that gap; only the owner closes it. Never report a pass of this loop as evidence that a design is good.

## Calibration

Leniency rules (North's "S3 reset"): on an existing app every critic gets the current-app shots (`screenshots/floor*.png`) beside the design; a design that reads below the floor is a regression and is listed as one. A critic that returns no gap for an image is not accepted: rerun once with "the owner has rejected designs like this before; list the three weakest regions". A critic pass that finds nothing twice is recorded in `STATE.md` as unreliable for that project, and the owner's reaction replaces it.

The owner's reaction is the truth. When the owner calls something worse than the critics did, write one line in `STATE.md` under Calibration ("critics passed the hero three times; the owner found it empty"), and put that line into every later critic prompt on the project as "earlier readers were too lenient about ...".

## References beside the build

When the owner gave references, pair each with the build at the gate: `python scripts/pair-shots.py --out .maverloom/screenshots/ref-vs-m3.png research/U-01.png shots/r1-c2/m3-hero.png`. It shows what was taken from the reference as a principle, and makes copying visible if it happened.

## Record

In `STATE.md`, per round: passes run, gaps kept and fixed, gaps refused and why, known gaps left open. Every number in a report carries the command that produced it, or the word "judged".

Related: [[pipeline/MOCKUP-GATE]], [[pipeline/FINAL-BUILD]]. Up: [[00-Index]]
