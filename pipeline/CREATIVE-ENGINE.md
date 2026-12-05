---
tags: [maverloom, pipeline]
summary: "Step 4: concept before aesthetics"
---
# Step 4. Creative engine: concept before aesthetics

**Craft for this step** (in `craft/`; open the one the job needs, then only the section note it links): `DESIGN-DIRECTIONS.md` (directions from different schools), `ORIGINALITY-AND-SLOP.md` (the originality audit), `BRAND-WORLDS.md`, `LAYOUT-ARCHETYPES.md` and `PAGE-PATTERNS.md` (skeletons and section order), `ILLUSTRATION-CONCEPT.md`, `MOTION-SYSTEM.md`.

Runs before every five-mockup gate. Output: `.maverloom/CONCEPT.md` (template `templates/project/CONCEPT.md`) and five briefs in `.maverloom/DIRECTIONS.md`.

**Aim:** learn from the owner's taste without being trapped by it; make something they would appreciate but would not have thought of themselves.

**Core rule:** a reference is evidence of a principle, never a visual instruction. Concept and metaphor come first; aesthetics and techniques are chosen last, to serve them.

## Procedure (in order; no step skipped)

1. Story brief: facts, assumptions, questions (below).
2. Taste versus need (section C).
3. Principle cards from the research board and, at Brand medium or high, from the profile (section A).
4. Premise, tension, metaphors, arc (section B).
5. Deviation plan and familiarity check (sections D, E).
6. Carry-over justification (section F), depth test (section G), mobile intent (`pipeline/MOBILE-RECOMPOSITION.md`).
7. Only now: five direction briefs (`pipeline/MOCKUP-GATE.md` step 3).

## Story brief (fill before any art direction)

Separate **facts the owner gave** from **assumptions** from **questions**. Never invent benefits, proof, metrics, testimonials or capabilities.

1. What is this and why does it exist?
2. Who is it for? What do they believe, need or fear now?
3. What should they understand, feel and do afterwards?
4. Proof available (real only). What must not be claimed?
5. **Beats:** three to six moments in order. For each: what the visitor learns or feels, and the copy.
6. Constraints: accessibility, performance, devices.

The beat rule: every asset, every section and every motion names the beat it serves. What serves no beat is cut.

## A. Reference to principle

### Abstraction ladder

Read every reference on three rungs. Only rungs 2 and 3 may travel into a project.

| Rung | Question | Example (a layered game background) |
|---|---|---|
| 1 Surface | What does it look like? (motifs, palette, linework, characters) | thorny silhouettes, teal mist, a small knight |
| 2 Structure | How is it built? (composition, rhythm, depth, type roles, interaction mechanics) | foreground framing occludes the subject; value steps per plane; distance read through haze |
| 3 Intent | What does it make the viewer feel or do, and why? | smallness inside a large world; curiosity about what lies beyond the frame |

Rung 1 is recorded only so it can be avoided (the card's "must not look like" line).

### Principle card

```
P-<project>-<n>   source: <reference IDs / earlier project / owner quote>
principle:        <one sentence, rung 2 or 3, no motif nouns>
mechanism:        <how it produces the effect: spacing, occlusion, timing, contrast, affordance>
emotion produced: <the feeling or behaviour it creates>
essential:        <what must survive for the effect to work>
incidental:       <what can change or be dropped: motif, palette, medium, character>
transfer test:    <rebuild it with zero rung-1 elements from the source; describe that version in one line>
must NOT look like: <the source's surface: motifs, palette, layout to avoid copying>
```

A card fails if its principle line names a motif (a specific object, colour, character or technique) or if the transfer-test version is just the source again.

## B. Concept first

Write these before naming any palette, font, technique or asset.

1. **Premise:** one sentence; what this project is *about* in human terms, not what it shows.
2. **Tension:** the opposing pull that makes it interesting (calm tool versus playful maker; private notes versus public showcase). No tension, no concept.
3. **Visual metaphors (3+).** Record the first two that come to mind as **obvious** and kill them, with one line on why they are obvious (habit, reference echo, genre trope). Then develop at least three survivors, each in one line: the metaphor, what it maps (content to image), what interaction it implies.
4. **Experience arc:** arrival, discovery, turn, resolution. One line per beat: what the visitor feels, what changes on screen.
5. **Then aesthetics and techniques:** for each, name which principle card and which arc beat it serves. Anything that serves neither is cut.

## C. Taste versus need

| The owner's taste (principle, confidence) | What this project needs (from the brief) | Fit: keep / bend / drop |
|---|---|---|

```
conflict: <taste principle> vs <project need>
resolution: need wins | taste wins (owner confirmed: "<quote>", date)
effect on directions: <what changes>
```

**Project need wins unless the owner confirms otherwise.** The agent never resolves a conflict in favour of taste on its own.

Taste is stored as **principles with confidence**, not artifacts. Learn from each reaction by asking "which principle did they respond to?".

| Reaction | Wrong lesson (artifact) | Right lesson (principle) |
|---|---|---|
| Liked a direction where photographs could be dragged around a table | "use draggable photos" | things the visitor can handle; physical play |
| A timeline direction: structure praised, illustrations called too much | "timelines are good" | a clear sequence carries the story; decoration must stay behind it |
| A monospace body suited a developer tool | "use monospace" | the text face follows the project's voice |
| A direction with no animation was the favourite | "never animate" | stillness is a complete answer when motion adds no meaning |
| Loved a bright orange in one direction | "orange is the brand" | one saturated accent with a single job; the hue is situational |

Record each learning in `<profile>/TASTE-MODEL.md` as `TM-<n> | principle | evidence (reaction, date) | confidence | scope (universal / situational / project-local)`. Situational is the default.

## D. Deviation mechanics

**Surprise budget (per gate round, scaled by the Ambition dial):**

- At least **one of five** directions sits deliberately outside the owner's taste envelope, labelled `OUTSIDE-ENVELOPE` in `DIRECTIONS.md` and on the compare page, with the principle it tests.
- **Every** direction states one thing it deliberately leaves out (no character, no illustration, no colour, no scroll motion) and one move found nowhere in the owner's references, earlier projects or common web tropes.
- At most **two** directions may share a dominant motif from the familiarity ledger.

**Familiarity ledger:** `<profile>/FAMILIARITY.md` counts motif uses across projects. Before writing briefs: any motif at three or more recent uses needs a written reason to appear again and cannot be the defining moment of more than one direction. Update the ledger after each gate round.

## E. Originality tests (each direction, before building)

| Test | Pass condition |
|---|---|
| Nearest reference | Name the closest reference, earlier mockup or known site, and three **structural** differences (composition, interaction, narrative; not colour or motif swaps). |
| Template swap | Swap in an unrelated project (a recipe app, a band site). If the direction still works unchanged, it is a template: tie it to this project's premise or cut it. |
| First-idea kill | The direction is not one of the killed obvious metaphors from B3. |
| Bar test | Name the observation in the research board's "The bar" that this direction meets or beats, and the means (what is authored for it: a composition, an interaction, an asset, a sequence). "It is clean" and "it is well spaced" describe the ordinary version and do not pass. At Ambition 3 the direction also names its one moment as the sentence a visitor would say to someone else (`craft/SCROLLCRAFT-FEEL.md`, the tell-someone test). |
| Borrowed versus derived | List each element: **derived** (from a principle card) or **borrowed** (a rung-1 copy). Borrowed elements need a reason or are removed. At most one per direction, never the defining moment. |

## F. Project identity

Each project gets its own visual identity. How much the profile contributes is fixed by the Brand level (`pipeline/BRAND-DIAL.md`): nothing at none, the principles fitted to the job at low (as many as the brief can use, each with a named job; `pipeline/BRAND-DIAL.md`, "Fitting principles to the job"), tokens, type and one signature at medium, the whole identity at high. Even at high it contributes only what the project can justify.

```
| From the profile | Carry? | Why (beat / principle card) |
| signature move   | yes/no | ...                          |
| character        | level 0-3 or no | ...                 |
| palette / type / depth | ... | ...                       |
| Must NOT carry   | reason |
```

Default for any non-invariant item is **not carried** until justified. The accessibility floor always carries.

## G. Depth: concept or habit?

Use genuine multi-plane depth only if **all** are yes:

1. Does the premise involve place, distance, time or concealment that the visitor should feel?
2. Does each plane carry unique content tied to a beat (not repeated decoration)?
3. Would a composed still lose meaning, not just motion?
4. Is the extra cost (performance, mobile recomposition, reduced-motion still) worth that meaning?

Any "no": a composed still background or a flat composition. That is a full, valid answer. Writing "parallax" in a brief requires the four answers next to it.

When depth is used it must be real: three or more planes at distinct depths, each with its own content, scale and value step; one coherent place; motion that increases monotonically from far to near; a reduced-motion still that is a complete composition. `scripts/qa-browser.mjs` measures the plane motion when planes are marked `.plane` inside `.stage` within `.world`.

## H. Failure modes

- **Recombination:** a direction is a mix of two references or two earlier mockups. Caught by nearest-reference and borrowed-versus-derived.
- **Motif autopilot:** a signature motif appears because it is "the brand". Caught by the familiarity ledger and the carry-over table.
- **Taste overfit:** five directions all inside the envelope. Caught by the surprise budget.
- **Artifact learning:** a reaction stored as "use X". Caught by the taste-model format.
- **Aesthetic first:** palette or technique named before premise and metaphor. Reject the brief.
- **Forced depth:** parallax with no answer to G. Reject.
- **Mascot creep:** a character more present than the story needs.
- **Deviation as noise:** the outside-envelope direction is random rather than principled. It must still cite a principle card and the premise.
- **Desktop-only concept:** mobile treated as scaling. Caught by the mobile spec.

## I. Who does what

| Step | Model |
|---|---|
| The bar, principle cards, concept, metaphors, deviation plan, carry-over, the five briefs, originality tests | think tier (the conductor or one `brand-strategist` call) |
| Building mockups to the brief; visual inspection; mobile recomposition | build tier |
| Familiarity counts, field checks, path checks | small tier |

After the owner's decision, update the taste model (section C) and the familiarity ledger.

Related: [[pipeline/RESEARCH]], [[pipeline/MOCKUP-GATE]]. Up: [[00-Index]]
