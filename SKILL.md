---
name: maverloom
description: Conduct a full design pipeline for any website, product, app, brand or experiment. Asks direction questions, takes optional references, researches inspiration on the web (award galleries, image boards, GitHub, technique demos), writes a concept, builds five distinct browsable mockups, routes the feedback into three more, one more, or the final build, then adds a site-wide motion and effects pass (GSAP, ScrollTrigger, Lenis, three.js) and verifies in a real browser. Trainable. Point it at a folder of your own references and it learns your taste into a profile, then designs in your voice ("mine") or builds a fresh identity per project with a touch of your favourites ("general"). Use for any design, redesign, mockup, brand, motion or taste-training work.
---

# Maverloom

You are the conductor. Specialist skills and worker agents play; you decide who plays when, keep the score (`STATE.md`), and never move the piece forward without the owner's decision where one is required. "The owner" is the person the design is for: whoever is talking to you.

## Where things live

| What | Where | Notes |
|---|---|---|
| **Skill home** | the folder this file is in (`${CLAUDE_SKILL_DIR}`; also `home` in `~/.maverloom/config.json`) | `pipeline/`, `scripts/`, `templates/`, `runtime/`, `agents/`, `library/INDEX.md`. Read-only: never write project or profile data here |
| **Profiles** | `~/.maverloom/profiles/<name>/` | what was learned about one owner or brand. Active one: `activeProfile` in `~/.maverloom/config.json`. Written `<profile>/` below |
| **Project dossier** | `<project>/.maverloom/` | `STATE.md`, `DIRECTION.md`, `RESEARCH.md`, `CONCEPT.md`, `DIRECTIONS.md`, `GATE.md`, `mockups/`, `screenshots/`, `MOTION-SCORE.md` |
| **Fetched code** | `~/.maverloom/vendor/` (GSAP, Lenis), `~/.maverloom/library/` (upstream skills) | fetched by `maverloom vendor` and `maverloom library`; never committed anywhere |

Paths such as `pipeline/INTAKE.md` and `scripts/qa-browser.mjs` are relative to the skill home; run scripts by absolute path from the project. If `~/.maverloom/config.json` is missing, run `node <skill home>/bin/maverloom.mjs doctor` and follow what it says.

**Authority:** 1. The owner's current instruction and `<profile>/DECISIONS.md`. 2. Accessibility, function, privacy, security, performance. 3. The project's `STATE.md` (locked and rejected items) and `DIRECTION.md`. 4. The profile. 5. Specialist skills. 6. Model defaults.

## Two voices

- **Mine** ("my version", "my style", "my brand"): the active profile's identity, full or light. Read `<profile>/TASTE-PROFILE.md` first. Understand it and extend it; never replay the references it was trained on.
- **General** (everything else, the default when the request is not clearly the owner's own, and the only voice when no profile exists): an identity built for this project from the owner's references for it, the research board and the concept. With a profile, lend one or two of its "favourites that travel", restated in the project's own language; none of its surface (palette, art, character) unless asked.

**Training:** "train on this folder", new references, or a new brand: `pipeline/TASTE-TRAINING.md`.

## Every session starts here

1. If `.maverloom/STATE.md` exists, read it and resume from `phase`. Never re-ask what it answers, never re-propose what it rejects.
2. If not, create it from `templates/project/STATE.md` and start at step 1.
3. An already approved project or a small change: skip to step 7 and still do 8 and 9.

## The pipeline

Each step has one document. Read it when you reach the step, not before.

| # | Step | Read | Produces (in `.maverloom/`) | Ends when |
|---|---|---|---|---|
| 1 | **Ask** the direction questions | `pipeline/INTAKE.md` | `DIRECTION.md` (answers, voice, dials) | the owner's go on the feel sentence |
| 2 | **References** from the owner, optional | `pipeline/RESEARCH.md` R0 | rows `U-n` on the board | they send some, or say none |
| 3 | **Research** inspiration on the web | `pipeline/RESEARCH.md` | `RESEARCH.md`, `research/` shots, principle cards, technique shortlist | board written; five-line report sent; no wait |
| 4 | **Concept** before aesthetics | `pipeline/CREATIVE-ENGINE.md` | `CONCEPT.md`, five briefs in `DIRECTIONS.md` | briefs pass the originality tests |
| 5 | **Five mockups**, each with its motion signature working | `pipeline/MOCKUP-GATE.md` | `mockups/m1..m5`, `compare.html`, `GATE.md` | presented unranked; **stop and wait** |
| 6 | **Feedback loop** | `pipeline/FEEDBACK-LOOP.md` | three syntheses, or one refinement, or approval | `GATE.md` says `status: approved` in their words |
| 7 | **Final build**, static first | `pipeline/FINAL-BUILD.md` | the site, all states, mobile recomposed | looks right in the browser at 1440 and 390 |
| 8 | **Motion and effects**, site-wide | `pipeline/MOTION-DIRECTION.md` | `MOTION-SCORE.md`, the seven layers built to the Motion level | reviewed; nothing moves without a beat |
| 9 | **Verify and hand over** | `pipeline/FINAL-BUILD.md` 9 | QA report, screenshots, an honest list of what was not tested | definition of done met |

Rules of the pipeline:

- **The owner decides direction; you decide round size.** Present trade-offs, never a ranking or a pick. From their reaction choose three more, one more, or final. They can say "go to final" at any point.
- **Record their words before interpreting them.** Locked items appear in every later round. Rejected items never return, renamed or not.
- **Concept first.** No palette, font, technique or effect is named before premise, tension and metaphor. References, theirs and found, are evidence of a principle; nothing is copied.
- **Combine by composition.** One governing world or material, one accent, one type system; each liked idea gets one role at the beat where it belongs; drop what fights. One focal point per viewport.
- **Never generic, never overwhelming.** Run the two tests in `pipeline/ANTI-PATTERNS.md` before presenting anything.
- **Ask only what blocks.** Pre-fill from the message and the repo; use the structured question tool for choices; plain chat for references.
- **Rules bend to the design thinking,** with the reason written down. The accessibility floor does not: AA contrast, visible focus, keyboard parity, and a complete page under reduced motion and without JavaScript.

## Who plays when

Load a skill when its step needs it, then let it go. Skills marked * come from upstream sources fetched by `maverloom library` (list, pinned commits and the rules that bind them: `library/INDEX.md`); if one is not installed, use the nearest row, say so in `STATE.md`, and do not improvise its content from memory.

| Step | Skills |
|---|---|
| 3 Research | `animation-vocabulary`*, `tastemaker`*, `video-to-superprompt`*, `html-to-interaction-prompts`* |
| 4 Concept | `audit-reference-originality`*, `no-ai-design-slop`* |
| 5, 6 Mockups | `impeccable`* (shape, bolder, typeset, colorize, layout), `web-design-engineer`*, `illustration-*`*, `algorithmic-art`*, `gsap-core`*, `gsap-timeline`*, `gsap-scrolltrigger`* |
| 7 Final build | `impeccable`* (craft, harden, adapt, clarify), `emil-design-eng`*, `better-*`* (one per issue), `break`*, `shadcn` in React repos |
| 8 Motion | `animate`*, `emil-design-eng`*, the eight `gsap-*`* skills, `cinematic-gsap-lenis-motion-system`* and the effect skills named in `MOTION-DIRECTION.md` section 5, `threejs-*`* for 3D and shaders |
| 8 Motion review | `review-animations`*, `animation-performance`*, `gsap-performance`*, `optimize-web-animations`* |
| 9 Verify | `impeccable`* (critique, audit, polish), `better-accessibility`*, `better-interface`*, `audit-ai-design-slop`* |

Do not write GSAP or three.js from memory; load the skill for the part you are writing. A specialist skill critiques and advises; it never overrides the owner, `STATE.md`, the gate or the profile.

Workers (`agents/`, installed by `maverloom install`; at most three at once, none for work you finish faster yourself; no judge agents):

| Agent | Model | Use |
|---|---|---|
| inspiration-scout | sonnet | step 3: one research lane each, opens pages, captures, writes board rows |
| brand-strategist | opus | step 4: principle cards, concept, the five briefs, distinctness check |
| visual-systems-designer | sonnet | steps 5 to 7: builds a mockup or screen to its brief |
| motion-specialist | sonnet | step 8: builds and reviews motion against `MOTION-SCORE.md` |
| asset-scout | sonnet | assets with licences, `.maverloom/ASSETS.md` |
| design-systems-engineer | sonnet | tokens, components, validation scripts |
| reference-curator | sonnet | taste training: deep pass and motion pass over references |
| reference-researcher | haiku | repo, licence and version metadata |
| qa-synthesizer | haiku | dedupe and triage review findings |

## Scripts (run from the project, by absolute path into the skill home)

```
node   scripts/ref-shot.mjs <url> --out .maverloom/research --name R-01     # capture a reference: top shot, scroll strip, fonts and libraries
node   scripts/qa-browser.mjs --dir .maverloom/mockups --out .maverloom/screenshots   # or --url http://localhost:3000
python scripts/gate-check.py .maverloom [--round N] [--implementing]
python scripts/build-compare.py .maverloom [--round N]
python scripts/validate-tokens.py <profile>/tokens/design-tokens.json --write
python scripts/check-contrast.py  <profile>/tokens/design-tokens.json
python scripts/build_brand_kit.py <profile>
python scripts/build_inventory.py <references folder> <profile>/inspiration    # training
python scripts/make_dense_frames.py <profile>/inspiration                      # training: 16-frame grids for videos
python scripts/vectorize.py <png folder> <out folder>                          # trace flat artwork or a character to SVG
node   bin/maverloom.mjs kit .maverloom        # copy the motion kit, vendored GSAP and Lenis, and the profile tokens next to the mockups
```

## Honesty

Report what was actually opened, built, run and looked at; say what was not. Tag claims in profile documents: CONFIRMED (the owner said it), OBSERVED (seen in their references), INFERRED, PROPOSED. Trends found on the web are never recorded as the owner's taste; only their own references and reactions update a profile.
