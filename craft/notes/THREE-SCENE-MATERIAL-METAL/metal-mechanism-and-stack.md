---
tags: [craft, three-scene-material-metal]
summary: "before building steel, brass, gold, copper or iron"
---
Up: [[craft/THREE-SCENE-MATERIAL-METAL]]

## Metal: mechanism and stack

**Mechanism:** a conductor has no colour of its own, so it looks like metal only when a dark environment holds a few very bright, hard-edged things to reflect, and the surface then bends those reflections with roughness that varies across it. Remove the bright cards and the same steel goes flat grey; remove the roughness variation and it goes CG-clean.

Verified stack of the demo: Three.js r169 (`three@0.169.0`), WebGL 2, GLSL patched into `MeshStandardMaterial`/`MeshPhysicalMaterial` with `onBeforeCompile`, `PMREMGenerator`, a HalfFloat MSAA target and a hand-written ACES pass. No post-processing library.

> In Maverloom: a 3D scene is a Motion 3 set-piece over a page that is complete without it. Keep a poster still in the markup for phones, reduced motion and no WebGL, and load the vendored three.js, not unpkg; colours and type named here are the demo's example.

*Source: 3d-metal-material (MengTo/Skills)*
