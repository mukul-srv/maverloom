---
tags: [craft, slop-gates]
summary: "gates 20 to 26: scale, column balance, section rhythm, overflow, wrapping labels"
---
Up: [[craft/SLOP-GATES]]

## Spacing & layout

20. **Spacing follows the scale, and internal padding never exceeds external gaps.** Per `references/style-tokens.md`'s Spacing scale: content cards (pricing tiers, feature cards, testimonials) have a real internal-padding floor (`space-6`/24px). Check the relationship, not just raw numbers: a card's internal padding ≤ the gap between it and its neighbors — if padding is *larger* than the space around it, the layout reads as cramped inside and empty outside at once. Every gap/margin/padding value is on the named scale; an arbitrary `padding: 17px` is a tell.
21. **Two-column sections have a deliberate column-balance treatment.** If one column (a headline block) is visibly taller than the other (a card stack, a short label list), it was vertically centered, filled with a real supporting element, or capped to match — not left to trail into empty space. A pricing section with three cards clustered at the top and dead space beneath them is this failure, concretely. See `references/component-patterns.md`'s Column balance section.
22. **Section-to-section separation is one consistent mechanism.** Every section boundary uses the same treatment (alternating tint, hairline divider, or fixed padding alone) recorded in the style lock — a page that mixes them boundary to boundary reads as unplanned.
23. **On a landing page, section padding is generous enough that each section reads as its own moment — not capped at a uniform, cramped value.** Check the actual numbers, not a vague impression: a pivotal section (hero, primary proof/demo) should be padded in the `space-32`–`space-48` (128–192px per side) range, and the combined gap between two adjacent sections should read as roughly 120–250px on desktop. See `references/style-tokens.md`'s Section-level padding section. This is a distinct failure from gate 22 (mechanism consistency) — a page can use one consistent separation mechanism and still fail this gate if that mechanism is applied at a cramped value everywhere. Does not apply to app-shell screens, which stay dense per the density guidance in `references/component-patterns.md`.
24. **Density matches the mood.** A premium/confident project shouldn't be cramped and cluttered; a dense/information-heavy dashboard shouldn't have so much whitespace that scanning takes longer than it should.
25. **No horizontal scroll at any width 320-1920px.** `overflow-x: clip` (not `hidden`, which breaks `position: sticky`) on both `html` and `body`; any `grid-template-columns` track holding an image uses `minmax(0, 1fr)`, never bare `1fr` (bare `1fr` takes the image's intrinsic width as its floor and blows past the viewport on phones); display headers set `overflow-wrap: anywhere; min-width: 0` so long compound words break instead of overflowing.
26. **No two-line clickable text.** No button label, primary nav link, footer link, tab label, breadcrumb, or CTA wraps to two lines at any width 320-1920px — it reads as a styling error, not intent. Fix by shortening the label, `white-space: nowrap` + parent reflow, or collapsing the nav into a menu. Hit targets ≥44×44px below 40rem.

> In Maverloom: no horizontal overflow at 320px and 44px touch targets are floors. The `references/...` files, `scripts/...` and `.tastemaker/...` paths a gate cites are the upstream skill's own and are not carried here; apply the rule the gate states.

*Source: tastemaker (codeswithroh/tastemaker)*
