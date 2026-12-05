---
tags: [craft, three-scroll-worlds-qa]
summary: "headings, focus, contrast, reduced motion"
---
Up: [[craft/THREE-SCROLL-WORLDS-QA]]

## DOM and accessibility

- Keep one logical heading hierarchy in document order.
- Ensure every chapter remains understandable when the canvas is hidden.
- Preserve full accessible headings when visual words are split.
- Mark decorative canvas and alpha foregrounds appropriately; provide text equivalents for meaningful 3D content.
- Make chapter navigation and interactions real links/buttons with visible focus.
- Use `aria-current` for the active chapter and accurate expanded/pressed states for controls.
- Keep the footer reachable without scroll trapping.
- Verify contrast at every chapter, not only the hero.
- Verify zoom at 200% and text reflow where applicable.
- Under reduced motion, snap to designed chapter frames, stop ambient loops, remove blur/stagger, and keep controls functional.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
