---
tags: [craft, three-post]
summary: "writing a full-screen shader pass"
---
Up: [[craft/THREE-POST]]

## Custom Passes

Wrap any `ShaderMaterial`-style shader object in a `ShaderPass`; its `tDiffuse` uniform receives the previous pass output. Keep custom effects before `OutputPass` while they work in linear space; place one after it only if it needs sRGB input, like FXAA.

*Source: threejs-postprocessing (CloudAI-X/threejs-skills)*
