---
tags: [craft, slop-gates]
summary: "gates 7 to 13: five-second test, fold, hierarchy, logo"
---
Up: [[craft/SLOP-GATES]]

## Hero & logo

7. **Hero passes the five-second and subtraction tests.** In five seconds, can a new visitor identify the product, its main value, and the primary action? Then remove every hero element that doesn't improve one of those answers. The default budget: one optional eyebrow, one headline, one short subhead, one primary CTA, at most one secondary CTA, one focused visual. Process rails, metric sidebars, floating proof badges, decorative stamps/orbits, file footers, and multiple competing mockups belong below the fold unless the product truly can't be understood without one.
8. **Hero fits the fold and sizes to its copy.** At 1280×800, the headline, lede, and primary CTA are all visible without scrolling; the headline is sized to its word count — including under 6 words, which still caps at the same ceiling the 6-8 word band uses, never above it — and its line-height clears descenders (see `references/hero-guidelines.md`). A short headline stacking one word per line is this failure, concretely. *Mood note: elegant/premium may run a taller art-directed statement fold, but even then the first screen must read as a complete, deliberate composition, never a headline sliced by the fold.*
9. **Hero motion preserves the hierarchy.** The entrance sequence reveals the message and focused visual in at most four coherent beats. It doesn't animate every internal label independently or use decorative motion that competes with the headline.
10. **Hero isn't centered-everything.** The eyebrow, headline, lede, and CTA are not all stacked on one centered vertical axis — pick at most two centered elements and break alignment for the rest (eyebrow or CTA sits off-axis). *Mood note: playful and elegant-narrow may center the hero when the canvas itself is the design, but even then the eyebrow or CTA sits off-axis.*
11. **No section headline outside the hero reaches hero scale.** Per `references/component-catalog.md`'s `S#` section-heads: a section headline caps at roughly 50-65% of the hero's full display size, and reads in 1-2 lines regardless of word count. This is a distinct failure from gate 8 — a page can pass the hero's own sizing discipline and still fail this one if a mid-page section headline independently reaches hero-scale type. The one exception is a Long-Scroll Narrative or Manifesto macrostructure's single deliberate large statement moment, stated as such — not the default treatment repeated at every section head.
12. **Logo is a real mark, not a letter in a box.** A single letter set inside a rounded/colored square or circle is the logo equivalent of the indigo gradient — the instant "AI generated this" tell. The mark is a simple, memorable geometric symbol (or a recolored library symbol per `references/logo-sourcing.md`), recognizable at 16px, paired with a wordmark in the locked heading font — not a monospace/system letterform dropped in a colored tile.
13. **Existing brand assets were preserved.** If the repository or brief already contained a logo/favicon/brand kit, the build reuses it unchanged unless the user explicitly requested a rebrand. Visual mismatch is a styling problem, not automatic permission to replace a distributed identity.

> In Maverloom: centred heroes and headline scale are decided by the concept; the tests (five seconds, subtraction, fits the fold) always apply. The `references/...` files, `scripts/...` and `.tastemaker/...` paths a gate cites are the upstream skill's own and are not carried here; apply the rule the gate states.

*Source: tastemaker (codeswithroh/tastemaker)*
