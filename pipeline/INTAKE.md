---
tags: [maverloom, pipeline]
summary: "Step 1: interview and direction questions"
---
# Step 1. Intake: the project interview and the direction questionnaire

Runs first, every time Maverloom starts on a project, unless `.maverloom/DIRECTION.md` already exists or the owner says "skip intake". Outputs: `.maverloom/FACTS.md` (what the project already says) and `.maverloom/DIRECTION.md` (template at the end). Same answers always produce the same dials.

"The owner" is the person the design is for: whoever is talking to you.

## How to run it

1. **Read past lessons, then the project, before asking anything.** First read `<journalDir>/Learnings.md` (`pipeline/JOURNAL.md`) and apply what fits. Flags in the invoking message (`--brand`, `--motion`, `--ambition`, `--profile`, `--lean` or `--full`; they are answers, not hints), the rest of the message, `.maverloom/STATE.md`, and everything the project already says about itself: the repo, README, product and UX documents, data and content files, the current design. Write `.maverloom/FACTS.md` from `templates/project/FACTS.md`: who and what, the content verbatim, the stated requirements verbatim, the current structure and look, constraints, assets, and gaps. Quote; do not paraphrase a requirement into something softer or stronger. Never record secrets. For a large repo give the reading to one worker and keep only its summary.
2. **Interview the owner about the project.** The questions come from the fact sheet: its gaps (content a strong design needs that the project does not hold), its conflicts (the documents name three different primary users; two structures are described and only one can be designed), and its edges (what is out of scope for this round). Ask them before rounds A to D, in plain chat or with the structured tool, at most four at a time. Each question says what was found and where, and lists first the answer the evidence supports. A project with no repo and no documents gets the same interview in plain words: what it is, who it is for, what a visitor must be able to do, what exists already. Record the answers in `FACTS.md` under "From the owner", in their words.
3. **Pre-fill rounds A to D from the fact sheet** and say in one line which answers you pre-filled. Ask only what is still open, with the structured question tool, one round per call (at most four questions), in order A, B, C, D. The option labels below are exact. Every question also accepts "Other".
4. "Other", "Not sure" or "You decide": take the default for the project's mode from the mapping table and record it under Assumptions. Ask one plain follow-up only if the answer blocks the work.
5. After round D, ask for references in plain chat, not the question tool (`pipeline/RESEARCH.md` R0). "None" is a complete answer.
6. Map answers with the tables below, write `DIRECTION.md`, show the feel sentence and the dial table, and get the owner's go before research and concept. To change something, change the answer and re-map; never hand-tweak a dial.

## Round A: what is this

| Q | Options |
|---|---|
| A1 What is it? | Portfolio or personal showcase / Product or tool (app, dashboard) / Story, editorial or explainer / Landing page for an offer |
| A2 Who decides or uses it? | People hiring or commissioning, deciding fast / Peers and community / General public or customers / Me, the owner |
| A3 The one thing a visitor should do | Contact or hire / Explore and discover / Complete a task / Read and understand a story |
| A4 Content state | Real content ready / Some real, some placeholder / Placeholders only / Take it from the existing site or repo (name the path) |

## Round B: how it should feel

| Q | Options |
|---|---|
| B1 Register (pick up to 2) | Calm and crafted / Playful and warm / Bold and loud / Quiet and technical |
| B2 Density | Spare, room to breathe / Balanced / Layered and intricate / You decide |
| B3 Light | Light / Dark / Shifts as you scroll / You decide |
| B4 Ambition | Solid and clear, nothing risky / Distinctive, people remember it / Showpiece, award-level / You decide |

## Round C: brand, motion, play

| Q | Options |
|---|---|
| C1 How much of your brand? (asked only if no level is set, as its own question: see "The Brand question" below) | none / low / medium / high, the recommended level first and labelled, each described for this project |
| C2 Motion | Still (hover and focus only) / Polished (reveals, micro-interactions) / Expressive (scroll choreography, moving display type, page transitions) / Showpiece (everything: pinned scenes, smooth scroll, WebGL or shader moments, custom cursor) |
| C3 Play | None / Light micro-interactions / One signature interaction / The visitor makes something |
| C4 Character (ask only if the active profile has one and Brand is high) | None / One cameo / Recurring signature / Not sure |

### The Ambition question (B4)

Ambition is how far the design is meant to reach. It is a setting, not a mood: `--ambition 1|2|3`, then `ambition:` in `STATE.md`, then `defaultAmbition` in the config. Asked only when none of those sets it: one question, three options, the recommended one first with a one-clause reason from this project (a tool or internal product: 1; most sites: 2; the owner's own showpiece, a launch, or a request for something impressive or immersive: 3). The recommendation is shown and the owner chooses. It is never set from the tone of a message.

| | 1 Solid | 2 Distinct | 3 Showpiece |
|---|---|---|---|
| Aim | clear, correct, well finished | not mistakable for another site of its kind | a visitor describes one moment of it to someone else |
| Research (`pipeline/RESEARCH.md` R3) | 30 listed, 12 opened, 4 studied | 45 listed, 20 opened, 6 studied | 60 listed, 30 opened (10 award winners), 8 studied |
| Directions outside the owner's usual taste | one of five | one of five | two of five |
| Each direction must carry | one thing left out | plus a move found nowhere on the research board | plus a named set-piece and its one moment, as a sentence |
| Measured against the bar | the brief says how it clears it | plus a critic reads the build beside an award-level reference | the same, and "nothing memorable here" counts as the first gap |
| Motion | as chosen | as chosen | at least 2 |
| Cost | lowest | middle | highest: the most research and the most authored work |

### The Brand question (C1)

Asked only when no flag, no `brand:` in `STATE.md` and no `defaultBrand` sets the level. One question, structured tool, four options. Work out a recommendation first (`pipeline/BRAND-DIAL.md`, "The recommendation"), put it first and label it "(Recommended)" with a one-clause reason drawn from this project. Write every option's description for this project, from the profile's "At each brand level" section and the fact sheet: which of the owner's principles would come in and what job each would do here, which tokens and faces, which signature move, whether the character appears. Never the generic sentence. The recommendation is shown and the owner chooses; the level is never set silently. If the answer is something other than a level, record their words, act on what they asked, and ask again only if the level is still unknown.

If no profile has been trained (`~/.maverloom/config.json` has no `activeProfile`), skip C1 and C4: Brand is `none`, and say once that `maverloom train <folder>` would let it learn the owner's taste.

## Round D: build and guardrails

| Q | Options |
|---|---|
| D1 Platform | Static HTML and CSS / React or Next in an existing repo / Another framework / Native mobile |
| D2 It must NOT feel like (pick any) | Generic SaaS / Neon cyberpunk / Stiff corporate / Childish or cartoonish |
| D3 Must-haves (pick any) | WCAG AA plus keyboard / Fast on low-end phones / Works without JS / Nothing beyond the always-on floor |

Generic AI-generated looks and overwhelming clutter are always on the "must not" list and are not asked (`pipeline/ANTI-PATTERNS.md`). The profile's own "What they refuse" list is added to it.

Then, in plain chat: "Any references? Links, screenshots, a site you like, a 'feels like...' sentence, or say none." Also ask for brand words already in use and anything that must stay as it is.

## Mapping (answers to dials)

| Answer | Sets |
|---|---|
| A1 Portfolio / Product / Story / Landing | Mode: Experience / Operate / Read (Experience if it is a story-led showcase) / Persuade |
| A2 Hiring / Peers / Public / Owner | Proof rule. Hiring or Public: every item carries one proof line (result, role or scope) and the hero links a key credential. Peers: voice may be looser. Owner: no audience copy |
| A3 | Primary action and beat order. Contact: the resolution beat is a contact moment. Explore: the work first. Task: the tool first. Read: story beats first |
| A4 | Real or repo content: use it, no placeholders. Placeholders: mark every item and flag it in DIRECTION.md |
| B1 | Calm and crafted: ease family `soft`, low texture. Playful and warm: ease family `snap` (overshoot allowed on expressive objects). Bold and loud: ease family `punch`, saturated accent at large scale. Quiet and technical: ease family `soft`, minimal texture. Two picks: the first sets ease and texture; the second sets palette temperament |
| B2 | Spare: Density 2. Balanced: 3. Layered: 4. You decide: Operate 2, Read 3, Persuade 3, Experience 4. Tool screens never above 4 |
| B3 | Theme light / dark / scroll-driven. You decide: scroll-driven only if the story has time passing, else the profile's default theme |
| B4 | Ambition 1 / 2 / 3. Sets the surprise budget (`pipeline/CREATIVE-ENGINE.md` D): 1 = one OUTSIDE-ENVELOPE direction; 2 = one, plus every direction carries a move not found on the research board; 3 = two OUTSIDE-ENVELOPE directions and every direction names a set-piece. Ambition also sizes the research (`pipeline/RESEARCH.md` R3): the higher it is, the more award-level work is opened and studied first. You decide: Operate 1, others 2. Set by flag, project state or the saved default before it is asked, and never inferred from phrasing (see "The Ambition question") |
| C1 | Brand `none` / `low` / `medium` / `high`. What each level reads, uses and writes back is the table in `pipeline/BRAND-DIAL.md`; follow it to the letter. Set by flag, project state or the saved default before it is ever asked, and never inferred from phrasing |
| C2 | Motion 0 / 1 / 2 / 3 (`pipeline/MOTION-DIRECTION.md` section 2). Tool screens are capped at 1 whatever the answer. Ambition 3 raises Motion to at least 2 |
| C3 | Play 0 / 1 / 2 / 3. Every interaction keeps a non-pointer path |
| C4 | Character presence 0 / 1 / 2. Level 3 (protagonist) only if the story needs one and the owner says so. Not sure: 0 |
| D1 | Where it is built (`.maverloom/` for mockups; the repo for the real build), which motion stack is available (`MOTION-DIRECTION.md` section 4), how QA runs (`qa-browser.mjs --dir` or `--url`) |
| D2 | Anti-references: they enter the research board as the kill list and the familiarity check as banned motifs |
| D3 | Hard acceptance checks. "Works without JS" caps Motion at 2 and requires a complete static page as the no-JS state |

Depth (parallax planes) is not asked. It is decided in the concept by the depth test (`pipeline/CREATIVE-ENGINE.md` G).

## Rules the direction always carries (not asked)

One governing world or material, one accent, one type system, one role per idea. One focal point per viewport. Mobile recomposed, not scaled. The accessibility floor, including a reduced-motion state that is a complete page. Never generic, never overwhelming (`pipeline/ANTI-PATTERNS.md`).

## DIRECTION.md template (fill exactly; keep field order)

```
# Direction: <project>      date: <yyyy-mm-dd>      profile: <name or none>
status: DRAFT | approved (owner's words: "...")

## Answers
A1 <> | A2 <> | A3 <> | A4 <> (source: <path or none>)
B1 <> | B2 <> | B3 <> | B4 <>
C1 <> | C2 <> | C3 <> | C4 <>
D1 <> | D2 <> | D3 <>
References given: <links, files, words, or "none">
Pre-filled from FACTS.md or the message (not asked): <list>
Project interview: <the questions asked from the fact sheet and the answers, or "nothing open">

## Derived dials
Mode: <>   Ambition: <1-3> (source: <flag/project/default/asked>; recommended: <level, reason>)   Theme: <>   Density: <1-5>
Motion: <0-3>   Ease family: <soft/snap/punch>   Play: <0-3>   Character: <0-3 or n/a>
Round size: <full/lean> (source: <flag/project/default>)   Research quota: <the column of pipeline/RESEARCH.md R3 that applies>
Brand: <none/low/medium/high> (source: <flag/project/default/asked>; recommended: <level, reason>)   Principles fitted: <list, or none>   Signature chosen (medium): <which, or n/a>
Proof rule: <yes/no>   Primary action: <>   Depth: decided in CONCEPT.md

## Feel sentence
A <B1> <mode> for <A2> that gets them to <A3>. <B2>, <B3>, motion <C2>. Not <D2>.

## Acceptance checks (from D3 and the always-on rules)
<list: AA contrast, keyboard, reduced-motion state, no-JS state, mobile recomposition, axe, 320px reflow, frame budget, ...>

## Assumptions (every "Other", "Not sure" or "You decide")
<list>   Open questions: <only blockers>

## Next
References (R0), research board with the bar, CONCEPT.md, then the five-mockup gate (lean: five first screens).
```

Related: [[pipeline/BRAND-DIAL]], [[pipeline/RESEARCH]]. Up: [[00-Index]]
