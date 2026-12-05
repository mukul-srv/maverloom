---
tags: [craft, three-scene-sky]
summary: "final checks on seam, sun agreement and fallbacks"
---
Up: [[craft/THREE-SCENE-SKY]]

## Verify the sky background

- A full orbit and vertical look reveal no seam, stretched clouds, dome edge, or camera translation parallax.
- Sun direction, shadows, rays, and reflections agree at the intended hero view.
- Day/dusk/night changes avoid flashes, double tone mapping, and mismatched fog.
- The sky remains useful before its image loads and when that image fails.
- Mobile and 2× rendering preserve the horizon and avoid unexpected environment rebuilds.

*Source: 3d-sky-background (MengTo/Skills)*
