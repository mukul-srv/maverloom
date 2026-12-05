---
tags: [craft, hover-reveal]
summary: "a foreground card that shares the reveal"
---
Up: [[craft/HOVER-REVEAL]]

## Nested glass or refraction cards

When a foreground card must reveal the same alternate treatment:

1. Stack the same base and reveal assets inside the card.
2. Use the same viewport pointer state.
3. Subtract the card's `getBoundingClientRect().left` and `.top` before setting its local mask coordinates.
4. Preserve the card's own crop and border radius.
5. Update the card and hero from the same animation frame so the refraction does not lag.

*Source: reveal-hover-effect (MengTo/Skills)*
