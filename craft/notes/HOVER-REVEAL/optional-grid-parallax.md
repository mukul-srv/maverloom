---
tags: [craft, hover-reveal]
summary: "a barely moving background grid"
---
Up: [[craft/HOVER-REVEAL]]

## Optional grid parallax

Add a subtle grid only when it supports the art direction.

- Use a `48px` SVG or CSS grid.
- Keep opacity near `0.1`.
- Normalize the eased pointer around the component center.
- Limit drift to `±16px`.
- Ease grid offset with factor `0.06`, slower than the reveal.
- Disable the drift under `prefers-reduced-motion`.

The grid is atmosphere, not the focal interaction. It should barely move.

*Source: reveal-hover-effect (MengTo/Skills)*
