---
tags: [maverloom, pipeline]
summary: "Recomposing for phones"
---
# Mobile recomposition

**Craft for this step** (in `craft/`; open the one the job needs, then only the section note it links): `RESPONSIVE-AND-COMPOSITION.md`, `PLATFORM-CONVENTIONS.md`.


Mobile is **recomposed, not scaled or cropped**. Applies to every mockup and build.

## Rules

1. **Keep the primary composition.** The key elements of each section stay in the viewport where practical; rearrange them rather than letting them fall off-screen.
2. **Resize and reposition, per element.** Type, illustration, cards and spacing each get their own mobile size and place. Uniform scale-down is a failure.
3. **Preserve identity and hierarchy.** What leads on desktop leads on mobile; the signature moment survives (in a mobile form if needed).
4. **Compact sections.** Avoid needless vertical scrolling inside a section: tighten spacing, re-stack, drop secondary decoration before adding height.
5. **Nothing extends beyond the screen.** No horizontal overflow, no clipped text, no element bleeding past the edge unless it is an intentional crop of decorative art (`aria-hidden`, no text, no control).
6. **Readability and usability first.** Never shrink text or targets to keep a composition.
7. **Depth on mobile:** fewer planes, each still with unique content; no pointer drift; touch never required for meaning.

## Per-project mobile composition spec

Write one per direction (in `CONCEPT.md` section 10, then in the brief):

```
direction: <name>                 width tested: 390 (and 360)
leads:      <the first thing seen; must be in the first viewport>
hero:       fits 100svh? yes/no (if no, why)
moves:      <element -> new position/size>
drops:      <secondary elements removed on mobile, and why it loses nothing>
re-stacks:  <multi-column -> order>
signature:  <how the defining moment works on touch>
thumb zone: <primary actions in the lower half; nothing critical in the top corners>
scroll:     <any section taller than 1.5 x viewport, and why>
```

## Measurable checks

`scripts/qa-browser.mjs` (mobile 390 x 844) flags overflow, off-screen text/controls, text < 12px, controls < 40px tall and unmarked nested scrollers (`data-scroll-ok` marks an intended one). Its thresholds are floors; the targets below are the bar. Verify the rest by screenshot.

| Check | Pass |
|---|---|
| Horizontal overflow | `document.documentElement.scrollWidth <= innerWidth` at 360 and 390 |
| Clipped text | no text node with `scrollWidth > clientWidth` under `overflow:hidden`; no text cut by the viewport edge |
| Interactive targets on-screen | every focusable element's box inside `0..innerWidth` |
| Body text size | computed body `font-size >= 16px` |
| Tap targets | interactive elements >= 44 x 44 px (or 44 px hit area via padding) |
| Nested scroll | no element with its own scroll on mobile unless intended (`data-scroll-ok`, visible controls) |
| Hero | key hero elements inside `100svh` at 390 x 844 |
| Section height | each section <= ~1.5 x viewport unless the spec gives a reason |
| Reduced motion | composed still works at mobile width with all text |

## Anti-patterns

- Desktop layout scaled down; tiny type to keep a composition.
- Hero illustration cropped so the subject leaves the frame.
- Horizontal scroll strips with no visible controls; scroll traps inside sections.
- Decoration kept while content is pushed below the fold.
- Absolutely positioned art that collides with text at narrow widths.
- Hover-only reveals with no tap equivalent.
- Fixed `100vh` heroes (use `svh`/`dvh`).

Related: [[pipeline/FINAL-BUILD]], [[pipeline/MOCKUP-GATE]]. Up: [[00-Index]]
