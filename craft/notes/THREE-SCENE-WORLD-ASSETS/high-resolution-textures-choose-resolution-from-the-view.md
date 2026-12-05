---
tags: [craft, three-scene-world-assets]
summary: "before picking texture sizes"
---
Up: [[craft/THREE-SCENE-WORLD-ASSETS]]

## High-resolution textures: choose resolution from the view

Make materials hold up at the closest intended camera view. Specify visible surface detail, mapping scale, and delivery cost together.

Identify hero surfaces, their nearest camera distance, projected pixel coverage, and target render scale. A texture need depends on visible UV coverage: if a surface spans 1200 physical pixels while showing half a tile, a roughly 2400-pixel-wide tile is a useful starting estimate. Inspect the result rather than assigning 4K or 8K to every map.

Use higher resolution for readable close-up albedo/normal details and lower resolution for smooth roughness or distant surfaces when they look equivalent. Match texel density across connected surfaces. Upscaling a small source cannot invent captured detail; obtain a better source or author appropriate procedural detail when necessary.

*Source: 3d-high-resolution-textures (MengTo/Skills)*
