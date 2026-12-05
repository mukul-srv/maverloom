---
tags: [craft, three-scroll-worlds]
summary: "the minimum verification list"
---
Up: [[craft/THREE-SCROLL-WORLDS]]

## Verify the whole journey

Follow THREE-SCROLL-WORLDS-QA.md. At minimum verify:

- every camera endpoint at 1440×900, 768×1024, and 390×844;
- slow, fast, reverse, scrollbar-drag, anchor navigation, reload-at-depth, and resize between chapters;
- material scale, UVs, texture color space, roughness response, contact grounding, shadow stability, fog depth, and post-processing;
- hover, focus, tap, activation, chapter gating, and interaction recovery after scrolling away and back;
- first-load poster, progressive chapter loading, failed asset, context loss, hidden-tab resume, and teardown;
- reduced motion, WebGL fallback, keyboard order, readable DOM, reachable footer, and a clean console;
- target-device frame time, draw calls, triangles, texture memory, transfer size, and shader compilation.

Build/DOM checks are not visual proof.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
