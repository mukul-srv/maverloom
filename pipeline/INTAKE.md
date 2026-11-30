# Step 1. Intake: the direction questionnaire

Runs first, every time Maverloom starts on a project, unless `.maverloom/DIRECTION.md` already exists or the owner says "skip intake". Output: `.maverloom/DIRECTION.md` (template at the end). Same answers always produce the same dials.

"The owner" is the person the design is for: whoever is talking to you.

## How to run it

1. Read what is already known: the invoking message, the repo (real content, current design, data files), `.maverloom/STATE.md`. Pre-fill every answer you can prove and say in one line which ones you pre-filled. Ask only what is still open.
2. Ask with the structured question tool, one round per call (at most four questions), in order A, B, C, D. The option labels below are exact. Every question also accepts "Other".
3. "Other", "Not sure" or "You decide": take the default for the project's mode from the mapping table and record it under Assumptions. Ask one plain follow-up only if the answer blocks the work.
4. After round D, ask for references in plain chat, not the question tool (`pipeline/RESEARCH.md` R0). "None" is a complete answer.
5. Map answers with the tables below, write `DIRECTION.md`, show the feel sentence and the dial table, and get the owner's go before research and concept. To change something, change the answer and re-map; never hand-tweak a dial.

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

## Round C: voice, motion, play

| Q | Options |
|---|---|
| C1 Whose design is this? | Mine, full (my trained identity) / Mine, light touch (my tokens and one signature detail) / General, with a touch of my favourites / General, none of mine |
| C2 Motion | Still (hover and focus only) / Polished (reveals, micro-interactions) / Expressive (scroll choreography, moving display type, page transitions) / Showpiece (everything: pinned scenes, smooth scroll, WebGL or shader moments, custom cursor) |
| C3 Play | None / Light micro-interactions / One signature interaction / The visitor makes something |
| C4 Character (ask only if the active profile has one and C1 is "Mine") | None / One cameo / Recurring signature / Not sure |

If no profile has been trained (`~/.maverloom/config.json` has no `activeProfile`), skip C1 and C4: the voice is General, and say once that `maverloom train <folder>` would let it learn the owner's taste.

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
| B4 | Ambition 1 / 2 / 3. Sets the surprise budget (`pipeline/CREATIVE-ENGINE.md` D): 1 = one OUTSIDE-ENVELOPE direction; 2 = one, plus every direction carries a move not found on the research board; 3 = two OUTSIDE-ENVELOPE directions and every direction names a set-piece. You decide: Operate 1, others 2 |
| C1 | **Mine, full:** read `<profile>/TASTE-PROFILE.md` first; the profile's invariants, signature moves and character apply. **Mine, light:** the profile's tokens and type roles plus one signature detail. **General with favourites** (the default when the request is not clearly the owner's own): the project gets its own identity from references, research and concept; lend one or two "favourites that travel" from the profile, named in `CONCEPT.md`; none of the profile's surface (palette, art, character). **General, none:** the same without the favourites |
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
Pre-filled from repo or message (not asked): <list>

## Derived dials
Mode: <>   Ambition: <1-3>   Theme: <>   Density: <1-5>
Motion: <0-3>   Ease family: <soft/snap/punch>   Play: <0-3>   Character: <0-3 or n/a>
Voice: <mine-full/mine-light/general+favourites/general>   Favourites lent: <which, or none>
Proof rule: <yes/no>   Primary action: <>   Depth: decided in CONCEPT.md

## Feel sentence
A <B1> <mode> for <A2> that gets them to <A3>. <B2>, <B3>, motion <C2>. Not <D2>.

## Acceptance checks (from D3 and the always-on rules)
<list: AA contrast, keyboard, reduced-motion state, no-JS state, mobile recomposition, axe, 320px reflow, frame budget, ...>

## Assumptions (every "Other", "Not sure" or "You decide")
<list>   Open questions: <only blockers>

## Next
References (R0), research board, CONCEPT.md, then the five-mockup gate.
```
