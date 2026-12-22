---
tags: [craft, three-post-effects]
summary: "SSAO pass"
---
Up: [[craft/THREE-POST-EFFECTS]]

## Ambient Occlusion

three.js has no ambient-occlusion pass for EffectComposer. Under WebGPURenderer use `ao()` or `ssao()` (see WebGPU and TSL). Under WebGLRenderer, bake the occlusion into an `aoMap` (`threejs-materials`), or install the third-party `n8ao` package and its `postprocessing` peer: its `N8AOPass(scene, camera, width, height)` renders the scene itself, so it replaces `RenderPass` as the first pass of the chain.

*Source: threejs-postprocessing (CloudAI-X/threejs-skills)*
