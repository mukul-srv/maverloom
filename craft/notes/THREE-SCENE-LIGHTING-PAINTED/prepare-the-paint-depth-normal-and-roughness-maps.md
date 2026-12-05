---
tags: [craft, three-scene-lighting-painted]
summary: "authoring or baking the four textures"
---
Up: [[craft/THREE-SCENE-LIGHTING-PAINTED]]

## Prepare the paint, depth, normal and roughness maps

Use matching crops, orientation and aspect ratios for all four textures. Their resolutions may differ. Keep the original paint and alpha for the resting image.

| Texture | Interpretation | Detail to check |
| --- | --- | --- |
| Paint | sRGB colour and a straight-alpha silhouette | Keep the wrist and gaps between fingers transparent where the illustration is cut out. |
| Depth | Linear grayscale, white nearer the viewer | Shape large forms first. A painted black joint can be close to the viewer. |
| Normal | Linear tangent-space RGB, +Y up, neutral around (128,128,255) | Round the raised plates. Fine seams perturb the reflection without carving deep trenches. |
| Roughness | Linear grayscale, white matte | Separate glass, polished metal, tarnish, skin and cloth. Bright paint alone cannot distinguish these materials. |

Use existing authored maps when available.

> In Maverloom: the source's Python baking helper is not carried, so its usage lines are left out; author the maps, or derive normals from a depth image with your own tool.

*Source: relight-painted-surfaces (MengTo/Skills)*
