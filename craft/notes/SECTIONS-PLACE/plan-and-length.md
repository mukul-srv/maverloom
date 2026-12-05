---
tags: [craft, sections-place]
summary: "how many screens and photographs"
---
Up: [[craft/SECTIONS-PLACE]]

## Plan and length

The nav is not a screen; `footer.closing` is one; a 2-screen section counts two.

- **Full page,** 12 to 20 photographs, 2 to 3 a screen, at most 6 screens: hero, visit, the offer
  (a second offer may follow: a roaster's beans after the menu), the place, then orders or booking
  when taken (last before the footer, its cards or form in place of the close), footer.closing.
  Over 6 screens drop the place, never the booking.
- **Compact page,** 8 to 12 photographs, 4 or 5 screens: hero, visit, the offer, [the place],
  footer.closing.
- **Short page,** under 8 usable photographs (below): 3 screens, 2,700px at most at 1440,
  `<html data-page-mode="short">`.
- **No client photographs (the draft path):**
  **The hero is always a photograph
  when any frame fits:** the lead `pick` returns (a cafe's bar); a place whose trade leads with land
  (a guesthouse, a lodge, a remote inn) and whose brief names its region (Westfjords, Lofoten, the
  Lake District, a town) passes that region as `--place "<region as written>"`, and the landscape
  of that region leads, because a remote place is sold by where it stands (in testing: a remote
  guesthouse shown as a type band scored 3.5). The `statement` hero on `.ground-brand` only when
  the library holds no frame of the region and no lead. Every frame is listed in the report as a
  stand-in to replace; nothing on the page says so. **The count decides, not the trade:** after
  the words are repeated until `pick` answers "no new motif left" and a live search
  (`photos.mjs search --trade <trade>`, `IMAGERY-ICONS-PERF.md`) has added the frames it finds that pass the
  full-size look, under 8 frames in all (the client's own included) is the short page, whatever
  the trade (the library holds a bakery 4, a florist 3, pottery or a restaurant none: examples,
  not a list); 8 to 12 is the compact page, 12 or more the full page.

These three names mean only these lengths everywhere in the skill.
- **Photographs by section,** all distinct: hero 1; visit 1 (0 with a map); menu or prices 1; rooms
  2 to 6; goods 4; the place 3 (row), 1 (story) or a wall; orders 2 or 3, or booking 1; close 1. Nav
  panel photographs do not count.

> In Maverloom: stand-in frames are disclosed in the handover and recorded in the licence ledger. `pick`, `--place`, `photos.mjs search` and "the library" are the source's stand-in photograph tool: here frames come through asset sourcing (`IMAGERY-ICONS-PERF.md`), and the count of usable frames still decides the length.

*Source: taste-skill (Leonxlnx/taste-skill)*
