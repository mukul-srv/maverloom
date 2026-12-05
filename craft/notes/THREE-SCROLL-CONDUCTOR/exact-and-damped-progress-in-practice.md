---
tags: [craft, three-scroll-conductor]
summary: "why interface state reads exact progress and the camera reads the damped value"
---
Up: [[craft/THREE-SCROLL-CONDUCTOR]]

## Exact and damped progress in practice

Measure section centers into `anchors[]`. Convert `scrollY` into a fractional chapter value such as `2.35`, where `2` is the current camera frame and `.35` is progress to the next.

Keep:

- `rig.target`: exact chapter progress from the document;
- `rig.smooth`: damped render progress;
- `activeChapter`: `Math.round(rig.target)` for interface and foreground ownership.

This separation is why the camera can feel heavy while navigation remains correct.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
