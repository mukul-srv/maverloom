---
tags: [craft, three-scene-water-ocean-reference]
summary: "bow hump, trough and hull foam"
---
Up: [[craft/THREE-SCENE-WATER-OCEAN-REFERENCE]]

## Hull interaction

`hull.halfWidths` holds the waterline half-width at 36 stations from `zMin` to `zMax` (stern to bow). The reference sampled its procedural hull 0.1 m above the waterline. The shader uses them for:

- a bow hump: `+0.55 · exp(−((lz − (bow − 3))/5)²) · exp(−(out/2.6)²)`
- a shallow trough alongside: `−0.18`, between lz −16 and 12
- a foam band hugging the hull: width `0.55 + 1.5·bowF + 0.8·sternF`, stronger toward the bow, plus a bow wave 3–16 m aft of the stem

The true waterline moves with roll and heave, so the foam band sits on both sides of the static line rather than on it.

*Source: 3d-ultra-realistic-water (MengTo/Skills)*
