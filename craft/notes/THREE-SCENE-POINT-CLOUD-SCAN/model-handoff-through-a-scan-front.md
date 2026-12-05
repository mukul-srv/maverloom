---
tags: [craft, three-scene-point-cloud-scan]
summary: "swapping one 3D model for another with dots and wireframe travelling across the surface"
---
Up: [[craft/THREE-SCENE-POINT-CLOUD-SCAN]]

## Model handoff through a scan front

1. Put both characters into the same stage coordinate system, with soles at zero and crowns at one. Transform individual parts into that common rest space before measuring height. Apply the same skinning or idle deformation when drawing their overlays so a turning sleeve and its dots agree.
2. Build one coarse cage per part or separate island. `buildScanCage` (the cage builder in the next section) clusters packed XYZ vertices into cells, averages their positions and connects cells only along source triangle edges. Supply an index buffer or unpacked triangles. Draw the representative positions as points and the returned index pairs as lines. Start around 48 cells per character height and refine fingers and facial features if needed. Cache per asset. For a quantized source, cluster in the original integer units and then convert the returned positions to stage coordinates. A 450-unit cell in this game’s signed 16-bit vertex buffer reproduces the original point and edge counts across all four characters.
3. Use a bottom-to-top front over roughly 1.2 seconds. Ease the front from below the boots to above the hair. With normalized stage coordinates, a useful field is `p.y + 0.05*p.x + 0.01*sin(18.0*p.z)`. Let `d = front - field`. Show the incoming opaque material where `d > gap` and the outgoing material where `d < -gap`. Start with a gap of 0.02 body heights. Render each mesh using its own coordinates.
4. In the gap draw the actual cage. A starting alpha is `1.0 - smoothstep(0.01, 0.07, abs(d))`. Carry the dots slightly ahead of the edges, offsetting them a little along their normals if available. Feather the point sprites with `gl_PointCoord`. Write opaque surfaces to depth first, then depth-test overlays with depth writes off and a small bias for coplanar edges. Cull or attenuate back-facing samples. Restore the renderer state afterwards.
5. Keep the current body visible until the next mesh and its maps are drawable. Use a selection token to discard stale loads. Settle a rapid second selection to one complete body before starting the next handoff. Release transient GPU resources on completion or exit. Under reduced motion, commit the ready mesh directly.

> In Maverloom: "character" stands for any pair of models (two products, two states of one object). The 450-unit cell is a figure from the source game's assets; start from the 48 cells per height the step gives.

*Source: build-point-cloud-scan (MengTo/Skills)*
