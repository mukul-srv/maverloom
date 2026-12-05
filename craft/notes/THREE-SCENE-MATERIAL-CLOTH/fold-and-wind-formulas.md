---
tags: [craft, three-scene-material-cloth]
summary: "writing the fold curve and the wind terms"
---
Up: [[craft/THREE-SCENE-MATERIAL-CLOTH]]

## Fold and wind formulas

- Rows of 160 samples and 120 rows. Per row, a tangent angle `α(s) = av·env·(sinθ + 0.16 sin(2θ+0.8)) + 0.26·av·sin(2.7θ+…) + 0.12·av·sin(5.4θ+…)`, `θ = k s + wp·sin(0.43ks+1.7+0.8vn) + 0.6·sin(0.19ks+4vn) + 1.4vn`, integrated to x and z; subtract the row's mean z so rows do not walk. Amplitude `av = amax·fullness·(0.55+0.45·smoothstep(0,0.3,vn))`.
- Wind: billow `w·(0.045+0.10·gust)·sin(πs/W)·vn^1.4`, a travelling ripple `0.012·sin(6.5s − 2.4t + 2.1vn)·vn²`, a pendulum swing and a phase wobble inside θ. Gust `0.55 + 0.45·sin(0.37t + 0.9 sin 0.11t)`.
- Free edges turn under on a half circle; the bottom hem returns up the back; linen ends in a raw fray (warp threads kept, weft discarded) plus 520 loose strands.
- Material: MeshPhysicalMaterial with sheen, sheen roughness, sheen colour, anisotropy (silk) and a baked 512² normal map per fabric. An `onBeforeCompile` adds: two-tone warp/weft dye, per-thread tone, cavity, dye wear on thread tops, stitches and a seam drawn in cloth metres, an anisotropic wrinkle bump, fold AO on indirect light and backlit transmission.

*Source: 3d-cloth-material (MengTo/Skills)*
