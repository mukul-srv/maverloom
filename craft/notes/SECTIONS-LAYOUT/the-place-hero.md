---
tags: [craft, sections-layout]
summary: "the hero of a cafe, shop or guesthouse page"
---
Up: [[craft/SECTIONS-LAYOUT]]

## The place hero

Every place page, never dealt: one still, full-bleed photograph of the place under the header with
nothing on it (no text, scrim, gradient, fade or box), the words on the ground below. It enters
once on load like every hero; no moment in the hero itself.

- 1440: `.hero.hero--photo` on `html[data-type="place"]`, `--photo: 480px` (the photograph at y 72
  to 552, its subject in the middle 640px), `--hgap: 40px`. Under it: the h1 at 48/53 on columns 1
  to 6 (x 120 to 708, y 592, at most three lines); from the split line (x 732) the sub-line at 20/30
  (the kind of place and where, with today's hours; at most two lines, 80 characters) and one filled
  48px main-action button 24px under it. The row ends by about y 760, never past 836.
- A shop or bookshop may take a letterbox inside the column instead: 1200 x 504, 24px under the
  header (`--photo: 528px`).
- 640 to 1023: the photograph at most 56vw tall, the words stacked under it, the hero ending by
  H - 24. 390: the photograph at least 390 x 292 (a phone crop, subject centred); with
  `data-phone-fill` on it (photos.mjs prints it with the 4:5 phone crop) it grows by whatever the
  words leave of the screen, to 390 x 488 at most (about 390 x 480 at 390x844), so the screen ends
  on the button and never on an empty band; `--hgap` 24, the h1 at 32/37 (three lines at most), the
  sub-line at 18/28, one 342 x 48 button; the stack ends at H - 24 (the phone bar waits until the
  button has scrolled away; without script, H - 24 - bar).
- The photograph is real and of this place in daylight: the room from the door, the counter with
  the machine, bread on shelves, the shopfront with customers, the workshop stand, an arrangement in
  a real room, the best room or the house. Never a mood shot, scenery, a cut-out or a hazy file; a
  florist never opens without flowers. The visit block is screen two, never inside the first.

> In Maverloom: a photograph with nothing on it and the pixel positions on a 1200 column are the source's house style for a place, one option; `data-phone-fill` and `photos.mjs` are its kit's way of giving the phone crop the room the words leave.

*Source: taste-skill (Leonxlnx/taste-skill)*
