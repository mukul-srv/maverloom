---
tags: [craft, three-performance]
summary: "static transforms, raycast cost, allocations"
---
Up: [[craft/THREE-PERFORMANCE]]

## CPU Work in the Loop

**Static transforms.** Every `render()` calls `scene.updateMatrixWorld()`, which visits every object and recomposes its local matrix from position, rotation and scale when `matrixAutoUpdate` is true (the default). For scenery that never moves, compose once with `mesh.matrixAutoUpdate = false; mesh.updateMatrix();`.

*Source: threejs-performance (CloudAI-X/threejs-skills)*
