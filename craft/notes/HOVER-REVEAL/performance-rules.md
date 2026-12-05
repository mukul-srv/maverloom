---
tags: [craft, hover-reveal]
summary: "keeping the loop cheap"
---
Up: [[craft/HOVER-REVEAL]]

## Performance rules

- Animate CSS custom properties from one `requestAnimationFrame` loop.
- Stop the loop after the pointer and radius settle.
- Do not call `canvas.toDataURL()` every frame.
- Keep both images at the same encoded dimensions and responsive source set.
- Use `will-change` only on the masked overlay.
- Test Safari with both `mask-*` and `-webkit-mask-*`.
- Avoid masking a huge page-sized layer when the effect only occupies one component.

*Source: reveal-hover-effect (MengTo/Skills)*
