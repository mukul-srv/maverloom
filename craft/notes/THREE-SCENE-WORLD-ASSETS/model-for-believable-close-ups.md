---
tags: [craft, three-scene-world-assets]
summary: "bevels, curve segments, branches and scans"
---
Up: [[craft/THREE-SCENE-WORLD-ASSETS]]

## Model for believable close-ups

Give manufactured edges a plausible bevel so they catch highlights. Preserve designed hard edges while smoothing curved surfaces; do not smooth every normal or indiscriminately weld UV seams. Recompute or preserve normals/tangents according to the modeling/export pipeline.

Spend curve segments where projected curvature is visible. Increase them around hero rims, roof silhouettes, and tight bends; use fewer on tiny distant parts. Check subdivision boundaries for pinching and displacement for cracks or detached surfaces.

For procedural branches, sweep rings along a smooth curve, transport the local frame to avoid sudden twist, taper continuously, and bury child starts inside the parent surface. Add denser rings at a flared root or strong curvature. Seijaku's `treeMesh` is a useful example of adaptive radial/longitudinal detail rather than uniform subdivision.

For scanned stones, preserve the scan's characteristic proportions. Excessive nonuniform scaling stretches both shape and surface features. Reuse the mesh with limited variation in rotation, placement, and scale; keep the most recognizable hero forms distinct.

*Source: 3d-high-poly-models (MengTo/Skills)*
