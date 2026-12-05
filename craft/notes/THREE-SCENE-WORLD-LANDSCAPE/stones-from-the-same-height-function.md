---
tags: [craft, three-scene-world-landscape]
summary: "scattering stones"
---
Up: [[craft/THREE-SCENE-WORLD-LANDSCAPE]]

## Stones from the same height function

Scatter with rejection sampling against slope, then `setMatrixAt` on an `InstancedMesh`. Weld the icosphere and scale it flat so they read as embedded rather than dropped:

```js
geo.scale(1, 0.62, 1); geo.translate(0, 0.3, 0);   // sunk, not resting
```

A few thousand at three or four sizes is enough. They matter most near the subject, where they give the eye something to measure scale against.

*Source: threejs-landscape (MengTo/Skills)*
