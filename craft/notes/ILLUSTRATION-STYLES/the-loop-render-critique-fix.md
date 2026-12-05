---
tags: [craft, illustration-styles]
summary: "checking a drawn card, scoring it, or briefing a judge"
---
Up: [[craft/ILLUSTRATION-STYLES]]

## The loop: render, critique, fix

Headless only. Never open a visible browser window to check a card.

1. Render at 2x: `node scripts/render.mjs card.svg card.png`.
2. Put the card next to the style's examples: `node scripts/render.mjs --sheet sheet.png examples/*.svg card.svg`. The question is "same hand, same set?", not "is it nice?".
3. Zoom where faults hide, re-rendered from vector rather than upscaled: `node scripts/render.mjs card.svg hand.png --zoom x,y,w,h --scale 8` (x, y, w, h in SVG units). Check every hand at 3x or more, plus faces, feet and every contact point.
4. Check the 1x read: the subject has to land at 480 px wide.
5. Write a harsh critique against the five criteria below, fix, and re-render. Expect four or more rounds before a card is honestly an 8.
6. Lint: `node scripts/lint.mjs card.svg --prefix xx- --palette style.json`. Fix every ERROR. Off-palette WARN entries must each be deliberate.

### Scoring: five criteria, 0 / 1 / 2 each

The bar for every card is 8/10: "polished and intentional, only minor nits". The question is "would a buyer of a commercial illustration pack accept this as a new card in it?"

1. **Style fidelity:** palette, line weight, outline and fill rules, decor vocabulary and density all match the style.
2. **Character drawing:** proportions right for the style, appealing face, hands that read, feet and shoes, hair, clothing folds.
3. **Pose and physicality:** the gesture reads instantly, with weight and contact, and nothing floats or intersects by mistake.
4. **Composition:** a clear focal point, balanced weight, the style's density, generous margins, nothing cramped or cropped.
5. **Subject clarity and craft:** the subject reads in one glance; clean edges, consistent stroke widths, no stray marks.

### When someone else judges

- One judge varies by up to 1.5 points on the same render. Use two fresh judges and score each card as the lower of the two.
- Give judges each card's own subject. A rubric that names only the first card's subject makes judges mark later cards against the wrong subject.
- To compare two versions, show one judge both in random order. Separate absolute scores drift by about a point between judges.
- When a judge's notes go back to the illustrator, send them to the same illustrator who drew the card. A fresh redraw rarely beats a focused fix.
- When fixing one element (a hand, a head), diff the before and after renders and confirm only that element changed. If a designer says "it was better before" about one part, restore that part in place and keep the other fixes.

> In Maverloom: the `scripts/render.mjs` and `scripts/lint.mjs` commands and the example cards belong to the source and are not bundled; render headlessly with the project's own browser tooling and sheet a new card against the cards already approved for the project. The upstream expects four or more rounds; here at most two rounds run between owner gates, then the card and its score go to the owner. The scores grade one card's craft; they never rank design directions, which the owner decides.

*Source: illustration-flat (MengTo/Skills)*
