---
tags: [craft, three-scene-water-ocean-reference]
summary: "floating a hull on the waves"
---
Up: [[craft/THREE-SCENE-WATER-OCEAN-REFERENCE]]

## Buoyancy

Sample `height()` at 9 hull points in ship space (forward, side): the centre counted twice, (±13, 0), (0, ±4.2), (7, ±3.8) and (−8, ±3.8). Then:

- heave target = weighted mean − 0.05
- pitch target = `atan2(mean(bow three) − mean(stern three), 22) · 0.85`
- roll target = `atan2(mean(port) − mean(starboard), 8) · 0.42 − 0.05`

Drive each with a damped spring, `v += (k·(target − x) − c·v)·dt`, using k, c = heave 5, 3.2; pitch 3.6, 2.6; roll 2, 1.7. Add a small bank into turns: roll −0.8 × turn rate.

*Source: 3d-ultra-realistic-water (MengTo/Skills)*
