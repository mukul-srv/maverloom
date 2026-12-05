---
tags: [craft, three-scene-water-ocean]
summary: "HDR target, tone mapping, sky cube and planar reflection"
---
Up: [[craft/THREE-SCENE-WATER-OCEAN]]

## Ocean colour and pipeline

- Every uniform colour is linear HDR. Render the scene into a HalfFloat target, and tone-map once in the composite: ACES, then sRGB. The reference sets `renderer.toneMapping = NoToneMapping` and applies ACES itself, at exposure 0.9 and bloom 0.35.
- The sky cube is rendered from the page's own sky shader, with the tiny sun disc left out. The analytic specular term draws the sun's path on the water.
- The planar reflection renders only a layer holding the objects that stand in the water. It clips at y > −0.05, and it reuses the frame's shadow map (`shadowMap.autoUpdate = false`).

*Source: 3d-ultra-realistic-water (MengTo/Skills)*
