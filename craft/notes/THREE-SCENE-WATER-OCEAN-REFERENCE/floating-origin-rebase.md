---
tags: [craft, three-scene-water-ocean-reference]
summary: "the ship travels far from the origin"
---
Up: [[craft/THREE-SCENE-WATER-OCEAN-REFERENCE]]

## Floating-origin rebase

When `|x|` or `|z|` of the ship passes 1200 m, round the ship position to whole metres `(tx, tz)`. Subtract that from every world-space thing: ship, camera, camera rig origin, wake trail (`wake.shift`), particles and islands. Add it to `waves.offX/offZ`, then call `waves.update(0)` so the phases absorb the shift. The detail and foam scroll offsets divide `offX/offZ` by the same scale they sample at (19, 7.3, 9, 3.3). A mismatched divisor makes the pattern jump at the rebase.

*Source: 3d-ultra-realistic-water (MengTo/Skills)*
