---
tags: [craft, three-scene-water-ocean-reference]
summary: "ordering updates and passes each frame"
---
Up: [[craft/THREE-SCENE-WATER-OCEAN-REFERENCE]]

## Ocean frame order

1. `dt = min(realDt, 1/20)`
2. `waves.update(dt)`: phases are wrapped on the CPU
3. Ship buoyancy from `waves.height()` (below)
4. Floating-origin rebase when the ship is more than 1200 m from the origin
5. Camera update. Clamp the camera to at least 2.2 m above `waves.height()` at its position.
6. `ocean.update({ time, camera, ship })`, then `wake.update(...)` with `step = speed·dt`
7. Re-render the sky cube every 0.25 s while the clouds drift
8. `reflection.render(scene, camera)`
9. Main pass into a HalfFloat, 4× MSAA target, then bloom, light shafts and the composite

*Source: 3d-ultra-realistic-water (MengTo/Skills)*
