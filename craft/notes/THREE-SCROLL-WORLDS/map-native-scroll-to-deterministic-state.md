---
tags: [craft, three-scroll-worlds]
summary: "exact versus smoothed progress"
---
Up: [[craft/THREE-SCROLL-WORLDS]]

## Map native scroll to deterministic state

Measure stable section anchors only after fonts and critical media settle. Convert `scrollY` into a fractional chapter value such as `2.35`.

Keep separate values:

```js
rig.target = progressFromScroll(scrollY);       // exact reproducible story state
rig.smooth = reduceMotion
  ? rig.target
  : damp(rig.smooth, rig.target, 5.2, dt);      // cinematic render state
```

Use exact progress for navigation, URLs, accessibility, foreground ownership, and interaction gating. Use smoothed progress for camera and visual interpolation only. The same scroll position must recreate the same state forward, backward, after a fast jump, and after reload.

Use THREE-SCROLL-CONDUCTOR.md as the baseline implementation. Keep native scroll as the source of truth; never integrate wheel delta into story position.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
