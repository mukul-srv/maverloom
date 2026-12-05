---
tags: [craft, sections-library-price-close]
summary: "three software plans"
---
Up: [[craft/SECTIONS-LIBRARY-PRICE-CLOSE]]

## pricing-three

**Job and use.** Software: three plans side by side, the middle one recommended, an optional
monthly or yearly switch.

**At 1440.** `.section-head` on the left line: "Pricing", one grey line, and the switch (two
`role=tab` buttons). 48px below, three `.card.card--plan.span-4`, the middle `.is-featured` with a
"Most popular" `.badge`. Each: the name, who it is for, the `.price` with "/month", a billing line
in both modes, a full-width button (`.btn--primary` only in the middle), 5 to 7 lines of what it
includes. From 1024 each card is a subgrid of its rows so buttons and lines align. Every price
carries `data-monthly` and `data-yearly`.

**At 390.** One column in plan order.

**Copy.** Example, Rotaro: "Priced per restaurant. Try any plan free for 14 days."; Team: "For
restaurants with 15 to 50 staff", €59/month.

**Visual and motion.** No ground; still. On tech the featured plan's border may be lit
(`fx-pricing`, or `data-glow="edge-glow"`: one light round its edge on hover or focus) when that is
the page's one effect.

**Mistakes.** Cards that change height on the switch; a saving that does not match the prices; plans
for something that is no subscription (a product, a place).

*Source: taste-skill (Leonxlnx/taste-skill)*
