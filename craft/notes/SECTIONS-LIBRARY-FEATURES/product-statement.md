---
tags: [craft, sections-library-features]
summary: "one paragraph, the product in one wide picture, three facts"
---
Up: [[craft/SECTIONS-LIBRARY-FEATURES]]

## product-statement

[Worked example](../assets/own/meter-portrait.html)

**Job and use.** One plain paragraph on what the product is and what makes it different, then the
product in one wide picture with three facts. Products (never on a place). Never straight after a
hero frame of the same width.

**At 1440.** The statement on `span-8`: an h2 (48px, at most 4 lines), the first sentence in ink,
the rest in `<span class="muted">`. 48px below, `.frame.frame--hero` on `span-12` (page CSS
`aspect-ratio: 2 / 1`) holding the cut-out photograph, centred, at least 64px from every edge; 48px
below, three facts on `span-4`: the value at 28px with its unit, a grey line. A
technical product may show the client's render or its object of its own kind instead (`.frame--lit`
with `<div data-print="print-…">`, its `hero` preset large and right of centre, the facts in
`div.frame__text` at the lower left). For a product without photographs, a stand-in photograph of the right kind of product (unbranded, listed under “Client must supply”) or its output built in HTML; a drawing only on a drawn page (house rule 6). A requested 3D view uses `data-product` (`effects-objects.md`).

**At 390.** The h2 at 30px; the frame square, facts under it as a list.

**Copy.** Example, Pellum (a desk lamp): "Pellum lights a whole desk without glare. <grey>One dial
dims it and turns it from warm light to daylight.</grey>"; facts "1,100 lm" Brightness, "2,700 to
6,500 K" Colour, "9 W" Power.

**Motion.** A cut-out: none. A technical product's object: its slow turn and its answer to the
pointer (the page's effect), with its own pause button.

**Mistakes.** A slogan; the grey part in a second paragraph; a cut-out in a box or touching the
edge; an object that is not the client's kind of product; facts that are claims.

*Source: taste-skill (Leonxlnx/taste-skill)*
