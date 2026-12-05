---
tags: [craft, sections-library-nav-proof]
summary: "what the hero recipes add: copy, pictures, windows, the drawing"
---
Up: [[craft/SECTIONS-LIBRARY-NAV-PROOF]]

## Heroes

The ten heroes and the place hero, with their numbers at 1440 and 390, are in `SECTIONS-LAYOUT.md`
section 3.
What the recipes add:

- **Copy** (`COPY.md`): the h1 names the category and the buyer or place in 2 to 8 words; the
  sub-line 15 to 30 words on how it works and the main benefit, with one hard fact (a place: 80
  characters with today's hours); the primary as a verb and an object, word for word in the nav, the
  close and the phone bar, and one quieter action (a place: none). Example, Halden Dental (a clinic
  in Malmö): "Dental clinic in central Malmö"; "Check-ups, cleaning and fillings from €95. Book
  online, most visits within a week."; "Book a check-up", "See prices".
- **Pictures** are the work: a photograph of the product in use, the place or the people (product,
  place, service); a phone for an app (a `.device` 280x570 built in page CSS, an 8px bezel, radius
  32, one fragment in its phone layout, `role="img"`); one window for a web app (`.frame--split` with
  `window` `.at-corner.to-edge` 56/56 and `cursor` or `notify` `.at-over` its lower-right edge); a
  technical product's object (`<div data-print="print-…">` on the lit ground, tech only). App
  buttons in text ("Download for iPhone"), never store badges beside the system buttons.
- **Window heroes** (`centred`, `collage`, a split window): the fragments pasted and rewritten to the
  client's names; the main one may loop (tech, with the frame's pause button), the second holds
  still; never more than two pieces, never tilted or scaled, never the kit's sample text, never a
  lone fragment floating in the middle of the frame.
- **The drawing** (`figure.drawing`, `starter.html`): only as a dimension figure beside a
  product's specs, on a page whose photographs already show the product: its side view as one
  inline SVG in true proportions (one unit a millimetre; `viewBox` the product plus 6%; `--ar` its
  width over height), two or three dimension lines (`.dim`) with their figures as
  `span.drawing__dim`. Never the hero, never the product's only picture, never on hardware (a
  technical product shows its photographs or the client's render), never on a page without
  photographs: that page shows stand-in photographs of its kind (`SECTIONS-PLANS.md`, Product; in testing: a drawn SVG
  arm as a robot maker's hero).

*Source: taste-skill (Leonxlnx/taste-skill)*
