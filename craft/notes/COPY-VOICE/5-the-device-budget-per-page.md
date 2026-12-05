---
tags: [craft, copy-voice]
summary: "counting rhetorical devices"
---
Up: [[craft/COPY-VOICE]]

## 5. The device budget, per page

None of these is banned; each works once. The problem is using them by default. `copy-lint.mjs`
counts them: over the budget is a WARN, twice the budget plus one or more is a FAIL (a tic).

| Device | Budget | Note |
| --- | --- | --- |
| Heading in two fragments "X. Y." | 1 | spend it where it lands hardest |
| Number-pair heading "Four X, one Y" | 0 to 1 | the most repeated model habit |
| Negation run "No X. No Y." | 1 | only when each item is a refusal a buyer can check |
| Contrast "X, not Y", isn't, rather than, instead of, without the | 2 in all | banning one form moves you to the next; count them together |
| Dry closing line on a paragraph | 2, never in a row | most paragraphs end on information |
| Pun on the name or its metaphor | 1, never the h1 | it is the page's one brand line (`COPY.md` rule 3) |
| Sign-off line in the footer | 0 | the footer holds facts (`COPY.md`) |
| Strip of figures | facts from the brief only | never invented KPIs |
| Virtue words about ourselves | 0 | the lint skips literal ones (a quiet room, calm water, genuine parts) and allows 2 |
| Lists of three | when there are three things | never in consecutive sentences |
| Step numbers on cards | only where the order is the content (a booking's steps) | none on features that read in any order |
| Eyebrow labels | 1 or 2 a page | a heading that names the thing needs none |
| Testimonials | the brief's only | name and role or town; none is fine |
| Response-time promise | 1, from the brief | the same words wherever it repeats |
| "Since [year]" | 1, from the brief | |

*Source: taste-skill (Leonxlnx/taste-skill)*
