---
tags: [craft, three-scroll-worlds-runtime]
summary: "the development overlay"
---
Up: [[craft/THREE-SCROLL-WORLDS-RUNTIME]]

## Debug surfaces

Ship a development-only overlay that can show:

- exact/smooth progress and direction;
- active and prefetched chapter groups;
- camera position, target, FOV, and waypoint labels;
- path and target curves;
- interaction proxy bounds and hit results;
- renderer triangles, calls, points, lines, textures, and programs;
- current quality tier and rolling frame time;
- asset group state and transfer size;
- toggles for fog, post, shadows, textures, wireframe, and fallback.

The debug overlay prevents subjective guessing. Remove or gate it in production, but keep the instrumentation callable.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
