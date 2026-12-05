---
tags: [craft, three-scene-water-ocean-reference]
summary: "bloom, light shafts and the composite"
---
Up: [[craft/THREE-SCENE-WATER-OCEAN-REFERENCE]]

## Ocean post-processing

- Bloom: 6 mips from half resolution. Prefilter threshold 1.6, knee 0.8, input clamped at 60. Upsample tent with gain 0.62. Composite × 0.35.
- Light shafts: sky-only mask (alpha 0 marks sky) × exp(−5·d²) around the sun at ¼ resolution, two radial passes (28 taps, step 0.034 then 0.011), × 0.55, tint (1, 0.72, 0.45).
- Composite: slight edge chromatic aberration, exposure 0.9, then ACES (RRT/ODT fit). A warm-highlight / cool-shadow grade and a gentle S-curve follow, then a vignette to 0.72, sRGB, and ±0.011 grain.

*Source: 3d-ultra-realistic-water (MengTo/Skills)*
