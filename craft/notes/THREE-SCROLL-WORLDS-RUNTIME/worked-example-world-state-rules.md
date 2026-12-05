---
tags: [craft, three-scroll-worlds-runtime]
summary: "keeping one scene and stable ambient density"
---
Up: [[craft/THREE-SCROLL-WORLDS-RUNTIME]]

## Worked example: World-state rules

- Keep the temple, gate, ground, sky, moon, and weather in one scene.
- Let camera depth and occlusion reveal the next place.
- Anchor ambient leaf/weather respawn ahead of the camera so density stays stable along the route.
- Keep camera-attached pointer effects in camera space so rig movement does not detach them from the hand.
- Render secondary card cameras only while their section is relevant.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
