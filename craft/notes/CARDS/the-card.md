---
tags: [craft, cards]
summary: "fill, border, radius, padding, title and text sizes"
---
Up: [[craft/CARDS]]

## The card

- Fill `--card`, one clear step off the page (light: white on `#f3f3f1`; dark: `#151517` on
  `#070708`, as x.ai's dark cards read against their page), or no border at all when the photograph
  or flat fill is the card.
- Border 1px, ink at 8 to 14%; inner top highlight 1px (white 5-7%, dark only). No blurred shadow at
  rest (a hard zero-blur offset is allowed as the rest style); a card with a link may show a soft
  shadow on hover only. A card with a link lifts 2px on hover; a card without one
  carries `.m-nolift`. Never tilted, never a carousel: rows show whole cards; press quotes stack.
- Rows on the grid: two-up 6+6, three-up 4+4+4, four-up 3+3+3+3, the first card on the left line,
  the last on the right, one height per row, every row full (`SECTIONS-LAYOUT.md` (Equal edges and the grid)).
- Radius `--r-lg` (20 on `soft`; 18 on a phone). Padding 32 from 1024px, 28 below, 24 on a phone:
  never under 24, and the text always inside it. A filled split panel pads 48.
- Title one line at the card-title token (20/18), weight 500. 8px, then at most two lines at 16/24
  in the ink (`--c-text`, 84% ink: never small grey text), at most 46ch. All running text in a card
  is 16/24 in that ink: points, the line under a stat, plan lines and lists, a quote's name and role, a
  result's bar labels. Muted small text is for labels only (a price's "/ month", a section tag).
  `.card--row` holds the lines at 2 from 1024px so titles and panels line up across a row.
- 32px from the last line to the panel. One `--p-h` per card group (page CSS), and a phone value beside it when
  the group's tiles stack into a two-screen section (`@media (max-width: 639px) { #features .panel { --p-h: 180px } }`
  holds four tiles of two lines each in two phone screens).

*Source: taste-skill (Leonxlnx/taste-skill)*
