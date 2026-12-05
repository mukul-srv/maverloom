---
tags: [craft, three-scene-lighting-wood]
summary: "before lighting timber, joinery or a workshop interior"
---
Up: [[craft/THREE-SCENE-LIGHTING-WOOD]]

## Lit wood: principle and stack

Wood only looks like wood under one directional key raking across a dark room, so the grain, the shadow seam and the light shafts are lit by the same window, tone-mapped once at the end, and each is measured on the finished frame instead of judged by mood.

Verified stack: Three.js r169 (unpkg), WebGL2, GLSL patched into `MeshPhysicalMaterial.onBeforeCompile`, a half-float MSAA target and a hand-written ACES pass.

> In Maverloom: a 3D scene is a Motion 3 set-piece over a page that is complete without it. Keep a poster still in the markup for phones, reduced motion and no WebGL, and load the vendored three.js, not unpkg; colours and type named here are the demo's example.

*Source: 3d-wood-lighting-scorecard (MengTo/Skills)*
