---
tags: [maverloom, pipeline]
summary: "Tests to run before presenting; what never ships"
---
# Anti-patterns: what Maverloom never ships

**Craft for this step** (in `craft/`; open the one the job needs, then only the section note it links): `SLOP-AUDIT.md`, `SLOP-PATTERN-LIBRARY.md` (the full list of tells), `FAILURE-PATTERNS.md`.

Checked before anything is shown to the owner, at every Brand level. Above Brand none, the active profile's own "What they refuse" list (`<profile>/TASTE-PROFILE.md`) is added on top and outranks this page.

## 1. Generic generated design

Work that looks produced by default settings.

Signs: interchangeable three-card feature grids; a centred hero with headline, subhead and two buttons and nothing else; purple-to-blue gradients and glow; glass panels with no reason; emoji as icons or bullets; font pairings chosen by habit; copy that could sit on any site ("seamless", "elevate", "unlock"); invented numbers and testimonials; decoration that maps to nothing in the brief.

**Test:** swap in an unrelated brand. If nothing breaks, it is generic. Tie it to this project's premise or cut it.

## 2. Negative complexity

Complexity is welcome. Complexity the eye has to fight is not.

| Positive complexity | Negative complexity |
|---|---|
| one focal point per viewport; the rest supports it | several things shouting at once |
| layers that read in order: first glance, second look, a reward for staying | everything at the same visual weight |
| dense and quiet moments alternate | density everywhere, no rest |
| one world, one accent, one type system | several materials, palettes or type voices mixed |
| detail that belongs to the story | effects and ornaments with no beat |
| motion that leads the eye to one thing | many things moving together |

**Test:** squint at each viewport and name the one thing seen first; then name what a second look adds. If the first answer is "nothing in particular" or the second is "I am not sure where to look", it fails.

## 3. Process failures

| Pattern | Why it fails | Correction |
|---|---|---|
| Every liked element stacked into one page | liking several ideas is not a brief to combine them | one world, one accent, one type system; each idea gets one role at the beat where it belongs; drop what fights |
| A rejected direction returning under another name | breaks trust in the loop | check the Rejected list in `STATE.md` before every brief |
| A reference copied: layout traced, art or copy reused | originality, licence | take structure and intent only (`pipeline/CREATIVE-ENGINE.md` A) |
| Invented proof: stats, quotes, capabilities | dishonest | placeholders marked as placeholders |
| Building the final on an implied approval | the owner decides direction | approval is their words about the direction, recorded in `GATE.md` |
| Five variations of one layout | no real choice | directions differ on four of seven axes |

## 4. Motion failures

| Pattern | Why it fails | Correction |
|---|---|---|
| Motion with no beat: reveals on everything, effects because the library has them | noise | `MOTION-SCORE.md`: no beat, no motion |
| Content hidden by the stylesheet until a script reveals it | blank page with JS off or reduced motion | initial states set by script inside a no-preference media query; `qa-browser.mjs` fails otherwise |
| Body copy scrubbed at a different rate from the page, or read while it moves | readability, motion sickness | display type may move; reading text holds still |
| Scroll taken from the visitor: rerouted, reversed, trapped | accessibility | pinning, scrub and smooth scroll are allowed; traps are not |
| Controls that can take focus while invisible inside a pinned scene | keyboard users land on nothing | focusable, visible when focused, in DOM order, or placed after the scene |
| Overshoot or bounce on controls and text blocks | reads as a toy | overshoot only on expressive objects |
| Decorative parallax: backgrounds sliding at different speeds with nothing on them | depth without meaning | the depth test (`pipeline/CREATIVE-ENGINE.md` G) |

## 5. Craft failures

Low-contrast or tiny labels; text clipped at 320 px; tap targets under 44 px; mobile treated as a scaled-down desktop; hover-only affordances; focus rings removed; stock photography used as filler; blur shadows and gradients applied by reflex; remote script tags and fonts in shipped pages.

A flagged item may stay when it is a deliberate, successful decision recorded with its reason. The accessibility floor is the exception: it does not bend.

Related: [[pipeline/MOCKUP-GATE]], [[pipeline/FINAL-BUILD]]. Up: [[00-Index]]
