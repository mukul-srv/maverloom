---
tags: [craft, three-scene-lighting-painted]
summary: "before adding pointer-driven light to a 2D painting, sprite or card"
---
Up: [[craft/THREE-SCENE-LIGHTING-PAINTED]]

## Relight a painting: what the light does

Steer one directional light across the entire illustration. A pointer over empty space should turn the reflection on a distant knuckle. The normal at the knuckle chooses which way it reflects, and its roughness determines how wide that reflection looks.

This technique works on a flat painted layer with an existing light baked into its colour. For a modeled object with geometry and a material under scene lighting, see THREE-SCENE-MATERIAL-METAL.md. For texel density, UVs and filtering of an existing PBR texture set, see THREE-SCENE-WORLD-ASSETS.md.

> In Maverloom: this is an M3 pointer effect; the painted image is in the markup and stays complete on touch, under reduced motion and without WebGL.

*Source: relight-painted-surfaces (MengTo/Skills)*
