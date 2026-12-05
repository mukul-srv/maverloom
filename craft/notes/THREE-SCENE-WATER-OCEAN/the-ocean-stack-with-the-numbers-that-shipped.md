---
tags: [craft, three-scene-water-ocean]
summary: "the constants for each layer"
---
Up: [[craft/THREE-SCENE-WATER-OCEAN]]

## The ocean stack, with the numbers that shipped

| layer | what it does | constants |
| --- | --- | --- |
| Spectrum | 8 Gerstner waves, deep-water dispersion `ω = √(g·k)` | L 78 → 3.1 m (×0.63 per step), A 0.8 → 0.02 m, headings 0, +23, −17, +38, −31, +12, −49, +64° off the wind, Q 0.17 → 0.03 (Σ 0.77) |
| Grid | exponential rings centred under the camera | `r = 11.92·(e^(0.033·i) − 1)`, 210 rings × 400 segments = 84,001 verts, 167,600 tris, reaches ~12.2 km; spacing `0.033·(r + 12)` |
| Footprint fade | per wave, in both shaders | `fade = 1 − smoothstep(0.18·L, 0.5·L, footprint)`; vertex footprint `1.2 × ring spacing`, pixel footprint `2 × (fwidth(x) + fwidth(z))` |
| Normal | per pixel, `normalize(cross(dP/dz, dP/dx))` | Jacobian `J = dPdx.x·dPdz.z − dPdx.z·dPdz.x` drives crest foam |
| Micro detail | baked 512² tile: 48 sines with integer wave vectors, amplitude ∝ \|k\|^−1.35 | two octaves at 19 m and 7.3 m (the second rotated 90°), strength `0.4·e^(−d/500) + 0.08` |
| Reflection | Schlick with water F0 = 0.02; 256² sky cube re-rendered every 0.25 s; half-res planar pass for the ship and islands | planar UV nudged by `N.xz · (0.06, 0.03) · clamp(30/d, 0.2, 1)` |
| Body | deep colour plus sunlit subsurface through the wave crests | deep (0.006, 0.03, 0.048), scatter (0.035, 0.3, 0.27) linear; scatter × toward-sun² × crest height × (0.35 + 4·(1 − N.y)) |
| Glitter | HDR specular, left for the bloom to catch | `pow(R·L, 90)·1.2 + pow(R·L, 12)·0.06 + pow(R·L, 1400)·40`, sun colour (4.2, 2.3, 1.1); bloom threshold 1.6, knee 0.8 |
| Foam | thresholds a Worley lattice by a mask, so the foam stays lacy | crest `smoothstep(0.6, 0.28, J)`; `foam = smoothstep(1 − m, 1.2 − m, pattern·0.88 + m·0.22)`; gone by 1600 m |
| Wake | 512² half-float field over 380 m, trailing the ship | Kelvin arm offset `1.2 + 0.35·a` (atan 0.35 ≈ 19.3°), arm decay 115 m, stern wash 170 m, calm slick 260 m |
| Haze | fogs into the sky's own horizon colour | `fog = (1 − e^(−d·2.8e-4))^1.6` |

*Source: 3d-ultra-realistic-water (MengTo/Skills)*
