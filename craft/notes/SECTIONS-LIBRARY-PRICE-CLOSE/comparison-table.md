---
tags: [craft, sections-library-price-close]
summary: "plans, models or before-and-after, row by row"
---
Up: [[craft/SECTIONS-LIBRARY-PRICE-CLOSE]]

## comparison-table

**Job and use.** Plans or models, or the product against how the job is done today, row by row.

**At 1440.** `.section-head`, then rows of `.grid` with `role=table` and its roles: the feature on
`span-4`; two options on `span-4 start-5` and `span-4 start-9`, three on `span-2`. A header row on
`--g-main` with each option's name, price and a button (`.btn--primary` only for the recommended).
Group headings in `.t-label`; 48px rows, each closed by a 1px rule; a check with an `.sr-only`
"Included", a grey dash ("Not included") or a short value. Nothing sticky.

**At 390.** Each option as its own block of rows; never sideways scroll.

**Mistakes.** Sideways scroll on the phone; columns off the grid; a sticky header.

*Source: taste-skill (Leonxlnx/taste-skill)*
