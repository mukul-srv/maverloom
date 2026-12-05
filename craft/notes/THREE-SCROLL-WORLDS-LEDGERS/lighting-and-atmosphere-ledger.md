---
tags: [craft, three-scroll-worlds-ledgers]
summary: "light systems per chapter and their fallbacks"
---
Up: [[craft/THREE-SCROLL-WORLDS-LEDGERS]]

## Lighting and atmosphere ledger

| system | chapters | intensity/range | shadow | purpose | fallback |
| --- | --- | --- | --- | --- | --- |
| sun/key | all | `2.2 → 0.8` | one 2048 map desktop, 1024 mobile | readable form direction | baked directional gradient |
| environment | all | `0.35–0.55` | none | material reflections/fill | hemisphere light |
| reactor core | 3–4 | emissive `2.4`, point `22`, range `9` | no | focal warmth | emissive + glow sprite |
| fog | all | density `.012–.026` | n/a | depth separation and seam cover | background grade |

Rules:

- Stabilize shadow camera bounds; a huge shadow frustum causes crawling and softness.
- Bias only enough to remove acne; excess normal bias detaches objects from the ground.
- Match practical geometry, emissive output, light falloff, and bloom.
- Keep transparent fog cards from intersecting the camera near plane.
- Seed particles so reloads remain visually stable when reproducibility matters.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
