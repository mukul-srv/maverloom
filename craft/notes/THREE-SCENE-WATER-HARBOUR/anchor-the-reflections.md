---
tags: [craft, three-scene-water-harbour]
summary: "reflections slide away from the things they reflect"
---
Up: [[craft/THREE-SCENE-WATER-HARBOUR]]

## Anchor the reflections

1. Render the reflected scene once into a colour target with a depth texture. Start at 768 × 432 with multisampling off. Compute mirror UVs on the flat plane, then displace the displayed surface.
2. After the reflection pass, read the reflected camera's projection and view matrices. Its projection already includes the oblique clip plane. Invert their product, unproject the depth sample using `depth * 2 - 1`, and divide by homogeneous W.
3. Measure the path from water to reflected geometry. Bend that path toward the ray reflected around the local wave normal, project it back into the mirror and limit the UV offset. A pile touching the water yields very little offset. A far sign breaks across a much longer reflected path.
4. Fade samples at the edge to the local sky colour. Mix the reflection with the water body using a grazing-angle Fresnel term. Keep the body dark enough to give the lettering and lamps contrast. Give every extra glint an actual emitter position, colour, power and approximate radius. The example supports up to eight. Refresh their world positions when lights move or districts change.

*Source: 3d-harbour-water (MengTo/Skills)*
