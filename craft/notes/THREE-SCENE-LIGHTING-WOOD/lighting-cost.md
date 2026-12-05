---
tags: [craft, three-scene-lighting-wood]
summary: "what each layer costs and the cheap lever"
---
Up: [[craft/THREE-SCENE-LIGHTING-WOOD]]

## Lighting cost

Full pipeline, one frame plus a 1 px readback: 7.4-7.9 ms at 1440x900 x1, 16.5 ms at 2880x1800 (DPR 2), 7.2 ms at 390x844 DPR 2. The shaft and wall-ray planes are the dearest layer (a 3-octave fbm per additive pixel: about 1 ms at x1, 5 ms at x2); the shadow map is free after the first frame because it is static; grain, env, key and dust are each about 0.2-0.7 ms. The cheap lever is the fbm octave count on the shafts (or drawing them at half resolution), not fewer planes. Do not conclude from one toggle: at 2x the noise between runs is about 1 ms.

*Source: 3d-wood-lighting-scorecard (MengTo/Skills)*
