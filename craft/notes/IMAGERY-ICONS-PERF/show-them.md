---
tags: [craft, imagery-icons-perf]
summary: "srcset and sizes, lazy loading, visible from the first paint, no effects on photographs, hover, corners"
---
Up: [[craft/IMAGERY-ICONS-PERF]]

## Show them

- A hero: `sizes="100vw"` (Recipe 3's top photograph is full width; never a vh term, which sends a tablet
  and a 3x phone to the largest file), `fetchpriority="high"`, eager, and a 780x975 (4:5) crop for the phone in a `<picture>`
  `<source media="(max-width: 639px)">` (subject inside the middle 342 px).
  Both carry `data-phone-fill`: keep it,
  so a place hero's photograph grows on a phone into what its words leave (`SECTIONS-LAYOUT.md`, the place hero). A hero
  photograph of your own gets it only when its phone source covers 4:5 at 390 (else it stays 4:3: shown taller, a 4:3
  file is blown up).
  Every other picture is `loading="lazy"` and `decoding="async"`, `width` and `height` set, `sizes` set to the shown
  width.
- A photograph in a nav menu or a tab panel drops `loading="lazy"`; neither holds more than it must (carousels and
  sideways rows are never built). `object-position` is the subject's place (`focus`), so a phone's square crop keeps the cup or the hand; a
  `wide` one (a row of three) keeps `--ratio: 66.7%` on its frame at every width.
- **A photograph is visible from the first paint**: never in an element that starts at opacity 0, clipped or moved for a
  scroll reveal, never under a print, dissolve or mask that develops on load, never a video in its place. Shoot 1440,
  1024, 768 and 390 and look for any empty frame (a grey, blank or half-loaded frame counts): an empty ground is a fault.
- **No print, grade or effect on any photograph**: no halftone, dither, duotone, engraving, grain, glitch, filter or
  blend mode, and no canvas over half of it. Mixed light gets a crop and one ratio system, not an effect. A print is a
  tech page's one effect, on a non-photo ground.
- **Hover**: a photograph in a card that links zooms to 1.03 (1.02 to 1.03 is the
  range) over 600 ms inside its own mask (the frame is `overflow: hidden`, never grows or moves); a photograph outside a
  linked card does nothing, so on a place every photograph that leads somewhere is a link (a room to its booking,
  goods to their card, the place to its story) and the hover shows in every section. No tilt, no rotation, no Ken Burns at rest; on a place the photograph never changes
  opacity. The linked card also lifts 2px.
- Place photographs are square-cornered, with no border, shadow, overlay or frame; product and service use one radius
  for every photograph; software windows one radius of 12 to 20px.

> In Maverloom: the rule against a photograph starting hidden for a reveal is house style; at Motion level 1 and up a reveal state is set by script inside `prefers-reduced-motion: no-preference`, so the photograph shows without it.

*Source: taste-skill (Leonxlnx/taste-skill)*
