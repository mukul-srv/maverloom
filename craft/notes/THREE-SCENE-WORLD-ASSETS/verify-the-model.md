---
tags: [craft, three-scene-world-assets]
summary: "final checks"
---
Up: [[craft/THREE-SCENE-WORLD-ASSETS]]

## Verify the model

- Compare the master and runtime mesh at the closest camera distance under neutral and final lighting.
- Inspect silhouette, bevel highlights, seams, contacts, shadow shape, and wireframe density.
- Walk across LOD thresholds and confirm there are no visible holes or distracting jumps.
- Measure startup, first interaction, full-frame draw calls/triangles, and frame time on desktop and mobile.
- Claim ultra-realistic appearance only when the rendered result supports it; record the measured geometry count separately.

Seijaku combines detailed swept trunks and scanned rock geometry with inexpensive instanced leaf cards. Do not interpret its appearance as evidence that every object needs a dense mesh.

*Source: 3d-high-poly-models (MengTo/Skills)*
