---
tags: [craft, three-scene-world-landscape]
summary: "final checks"
---
Up: [[craft/THREE-SCENE-WORLD-LANDSCAPE]]

## What to check before calling the landscape done

- Orbit below the horizon once. If you can see the sky through the ground, your winding is inverted.
- Look at the far ring. If the terrain is flat out there, your ridge amplitude is not scaling with distance.
- Switch time of day mid-transition twice in a row. It should never jump.
- Check on a retina display. Stars and thin geometry are where DPR bugs show first.
- Watch the draw call count, not the triangle count. 1.3M triangles in 18 calls runs at 120fps; 200k triangles in 900 calls does not.

*Source: threejs-landscape (MengTo/Skills)*
