---
tags: [craft, sections-library-features]
summary: "software: three to six jobs, one at a time, click only"
---
Up: [[craft/SECTIONS-LIBRARY-FEATURES]]

## tabs-tour

**Job and use.** Software only: three to six jobs, one at a time, in a frame that stays still.
Click only, never timed.

**At 1440.** `.grid`, top-aligned: left `span-5`, the `.section-head` (h2, grey line), then
`div.tabs[role=tablist]` with 3 to 6 `button.tab[role=tab]`, each with `aria-controls` naming its
`[role=tabpanel]` (two sentences and a `.link`) and its screen (`aria-controls="tab-1 screen-1"`).
Right, `.frame.frame--split.span-6.start-7` with a `.stage.stage--fade-br`: one slot per tab (all
but the first `hidden`), each placed as split-text-left's main piece, cut by the bottom; every panel
one fixed height, so the frame never resizes. system.js shows a tab's panel and screen together.

**At 390.** The tabs wrap onto rows (never a swipe row); the frame 48px under the active panel.

**Copy.** Tab labels: a verb and an object, 2 or 3 words, one grammar. Example, Ferrow: "Book a
session", "Move an appointment", "Pay by card", "Follow exercises".

**Motion.** The indicator slides on a click; only the shown screen loops.

**Mistakes.** Tabs built as divs; noun labels; a frame that changes size; the same fragment on two
tabs; tabs on a product, service or place page.

*Source: taste-skill (Leonxlnx/taste-skill)*
