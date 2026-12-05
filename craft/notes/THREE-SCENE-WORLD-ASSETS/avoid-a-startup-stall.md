---
tags: [craft, three-scene-world-assets]
summary: "loading order, workers, proxies for picking"
---
Up: [[craft/THREE-SCENE-WORLD-ASSETS]]

## Avoid a startup stall

Load visible hero geometry first and defer optional interiors or distant detail. Generate procedural meshes offline or in bounded work, use workers where useful, and reuse buffers instead of regenerating identical parts. Keep a useful coarse representation until the detailed asset is ready. Prewarm shader variants with supported asynchronous compilation when it materially reduces first-use hitches.

For selection and collision, use suitable proxies or a spatial acceleration structure. Repeated full-resolution triangle scans during pointer movement can make a visually smooth scene feel unresponsive.

*Source: 3d-high-poly-models (MengTo/Skills)*
