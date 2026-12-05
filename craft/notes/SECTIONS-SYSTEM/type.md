---
tags: [craft, sections-system]
summary: "text sizes, contrast, case, line length"
---
Up: [[craft/SECTIONS-SYSTEM]]

## Type

The dealt pairing (`SECTIONS-LAYOUT.md` (Type ladder and weights)) at the tokens `--t-h1`, `--t-h2`, `--t-h3`,
`--t-lead`, `--t-card`, `--t-body` 16, `--t-small` 14, `--t-label` 13, `--t-stat` (38/28,
under the h2). A place sets `--t-h2: clamp(24px, .762vw + 21px, 32px)`.

- Headline and text weights: `SECTIONS-LAYOUT.md` (Type ladder and weights) (the one place they are set); tight tracking.
- Text people read (sub-lines, card lines, list items, answers) is 16px or more, line height 1.5 to
  1.8, in `--ink` at 7:1 or more. `--muted` (4.5:1 or more) only for labels, dates, meta and a
  heading's grey run-on: `<h2>Send invoices in minutes. <span class="muted">Clients pay by
  card.</span></h2>`. Large text (24px+) in a muted half or an inactive row 3:1 at least. On a place
  every text is 4.5:1 or more, and every word on the brand band 7:1. Never 14px paragraphs or 15px grey card text.
- The hero has one quieter level of small text at most (a grey fact line, or a pill above the h1).
- Highlight by contrast, never by colour: no marker highlights or coloured bars behind words; colour
  inside a word once a page at most, never on a place.
- Sentence case everywhere; labels 13px at 500, never tracked capitals or small caps; italic only
  for quotes, attributions and contact lines. Curly quotes; a number never breaks from its unit
  (never "250 / W"); lines at most 62 characters (`.measure`). Nothing under 13px: notes, the legal
  line, dropdown heads, image text.
- One size per kind of element across the page (every card title, address, figure). A figure never
  outgrows the h2 or the h1, at 390 too. Every word is live text, never baked into a picture; text
  never shrinks to fit.

*Source: taste-skill (Leonxlnx/taste-skill)*
