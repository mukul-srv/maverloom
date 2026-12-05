---
tags: [craft, three-scroll-worlds-runtime]
summary: "fixed near-plane cut-outs that hand over per chapter"
---
Up: [[craft/THREE-SCROLL-WORLDS-RUNTIME]]

## Worked example: Foreground ownership

Each section owns a decorative foreground stage while parked. When its chapter wins the viewport, re-parent that stage to a single fixed `#foreground-sky` host outside the page stacking context.

- Incoming pieces begin off their anchored edge.
- Active pieces are fully opaque and settle at their designed bottom/side positions.
- The prior stage receives a retiring class for roughly 820 ms.
- Retiring pieces fade and blur out before returning to their source section.

Key placement rules by a stable `data-foreground` value, not by ancestry, because the active stage no longer lives inside its source section.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
