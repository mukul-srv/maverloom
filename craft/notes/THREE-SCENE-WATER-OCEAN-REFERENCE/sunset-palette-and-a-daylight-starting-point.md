---
tags: [craft, three-scene-water-ocean-reference]
summary: "choosing the linear colours"
---
Up: [[craft/THREE-SCENE-WATER-OCEAN-REFERENCE]]

## Sunset palette and a daylight starting point

| uniform | value |
| --- | --- |
| sun direction | normalize(0.66, 0.10, 0.745), about 5.7° elevation |
| `uSunColor` (ocean) | (3.6, 1.9, 0.95) in the scene; module default (4.2, 2.3, 1.1) |
| `uAmbient` | (0.2, 0.15, 0.24) in the scene; module default (0.22, 0.18, 0.28) |
| `uDeep` | (0.006, 0.03, 0.048) |
| `uSSS` | (0.035, 0.3, 0.27) |
| `uFoamCol` | (0.92, 0.9, 0.86) |
| fog density | 2.8e-4 |

A starting point for daylight, not tested in the reference: raise the sun above 30°, cut `uSunColor` to about (2.2, 2.0, 1.8), and set `uDeep` toward (0.004, 0.02, 0.04). Change the palette for the time of day and leave the spectrum, footprint fade, Fresnel and foam as they are.

*Source: 3d-ultra-realistic-water (MengTo/Skills)*
