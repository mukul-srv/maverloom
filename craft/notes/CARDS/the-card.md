---
tags: [craft, cards]
summary: "fill, border, radius, padding, title and text sizes"
---
Up: [[craft/CARDS]]

## The card

- Open repeats have no side padding, border or shadow. Box an actionable item with `.card--boxed` or `.plan`: a flat fill or ink edge for the box, never for what it holds. A plan shows what it includes as a picture or as measured bars, and the recommended one is the focal point (`craft.md`, Plans as objects; `assets/craft/pairs/pricing.html`). Hover changes colour or the title underline. Stack press quotes.
- Rows on the grid: two-up 6+6, three-up 4+4+4, four-up 3+3+3+3, the first card on the left line,
  the last on the right, one height per row, every row full (`SECTIONS-LAYOUT.md` (Equal edges and the grid)).
- A boxed item uses `--r-lg` (16px on soft) and 24px padding, 20px on phones. A filled split panel pads 48.
- Title one line at the card-title token (20/18), weight 500. 8px, then at most two lines at 16/24
  in secondary ink (`--c-text`), at most 46ch and 18 words. All running text in a card
  is 16/24 in that ink: points, the line under a stat, plan lines and lists, a quote's name and role, a
  result's bar labels. Muted small text is for labels only (a price's "/ month", a section tag).
  `.card--row` holds the lines at 2 from 1024px so titles and panels line up across a row.
- 32px from the last line to the panel. One `--p-h` per card group (page CSS), and a phone value beside it when
  the group's tiles stack into a two-screen section (`@media (max-width: 639px) { #features .panel { --p-h: 180px } }`
  holds four tiles of two lines each in two phone screens).

*Source: taste-skill (Leonxlnx/taste-skill)*
