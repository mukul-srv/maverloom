---
tags: [craft, three-scene-world-assets]
summary: "before adding geometry detail"
---
Up: [[craft/THREE-SCENE-WORLD-ASSETS]]

## High-poly models: establish what the camera needs

Build the requested close-up detail into the model, then make it practical to render. Judge realism through silhouette, proportions, material response, and lighting as well as polygon count.

Inspect the reference, intended hero angle, closest approach, orbit range, model scale, current mesh, and target hardware. Record the current triangle count and draw calls rather than labeling an asset high-poly from appearance alone. Keep a high-detail source/master when building new geometry so runtime optimization remains reversible.

Separate detail into three scales:

- **Silhouette:** outer contours, root flares, carved edges, folded fabric, roof curvature. Use geometry.
- **Surface form:** bevels, dents, joints, raised seams, deep cracks. Use geometry or justified displacement when the view reveals parallax and shadow shape.
- **Microdetail:** grain, pores, shallow scratches, fiber structure. Use material maps unless the extreme close-up actually resolves geometry.

Use the project's modeling tools or asset pipeline. Match real dimensions and proportions first, then add adaptive subdivisions, support topology, sculpting, or appropriately licensed scans. A dense mesh with incorrect proportions remains incorrect.

> In Maverloom: a 3D scene is a Motion 3 set-piece over a page that is complete without it. Keep a poster still in the markup for phones, reduced motion and no WebGL, and load the vendored three.js, not unpkg; colours and type named here are the demo's example.

*Source: 3d-high-poly-models (MengTo/Skills)*
