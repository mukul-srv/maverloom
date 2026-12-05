---
tags: [craft, sections-system]
summary: "nav height, section padding, gutters"
---
Up: [[craft/SECTIONS-SYSTEM]]

## Rhythm tokens

On `:root`, used everywhere (desktop / under 640px):

| Token | Value | Use |
|---|---|---|
| `--nav` | 72 / 56 | the fixed header |
| `--padt` | 120 / 96 | a section's top padding: the h2 sits here |
| `--padb` | 72 / 48 | a section's bottom padding (plus `--bar`) |
| `--gut` | 80 / 24 (place 120 from 1024) | the `.wrap`'s side margin: 1280 wide, 1200 on a place |
| `--hgap` | 48 / 40 (place 40 / 24) | the header to the hero's words, under `--photo` on a place |
| `--hpadb` | 64 / 24 | the hero's bottom padding (plus `--bar`) |
| `--bar` | 0, or `calc(64px + env(safe-area-inset-bottom))` with `nav.actionbar` under 640 | added to every bottom padding (the hero's only without script: the bar is never on the first screen); content is never cut to hide behind the bar |

Grid: `.grid` is 12 columns with a 24px gap (12 under 640); the column numbers are in
`SECTIONS-LAYOUT.md` (Equal edges and the grid). A picture wall is its own grid with a gap of 0 or 2px (page CSS
`.wall`), so the base grid keeps its gap.

> In Maverloom: the values are the source's; keep the idea of one set of rhythm tokens used everywhere.

*Source: taste-skill (Leonxlnx/taste-skill)*
