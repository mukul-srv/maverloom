---
tags: [craft, three-scroll-worlds-runtime]
summary: "the order to verify a scroll world"
---
Up: [[craft/THREE-SCROLL-WORLDS-RUNTIME]]

## Worked example: Verification sequence

1. Load at the top and compare the first live frame with the approved Kage reference.
2. Scroll slowly through every anchor; record camera, heading, rail, and foreground ownership.
3. Reverse through every boundary.
4. Flick from first to last, drag the scrollbar, and load an anchor URL at depth.
5. Resize while between chapters at 1440×900, 768×1024, and 390×844.
6. Enable reduced motion and force the WebGL fallback.
7. Inspect failed requests, console errors, DPR, hidden-tab pause, and teardown.

> In Maverloom: the "approved Kage reference" is the source's own demo; compare the first live frame with the project's approved mockup frame. The full checklist is THREE-SCROLL-WORLDS-QA.md.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
