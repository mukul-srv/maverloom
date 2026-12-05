---
tags: [craft, three-scene-water-ocean]
summary: "final checks"
---
Up: [[craft/THREE-SCENE-WATER-OCEAN]]

## Verify the ocean

- [ ] With the camera 2 m above the water facing the sun, the far sea resolves into haze and sheen, not grain. Toggling the footprint fade off makes the far band flicker between frames.
- [ ] Per-vertex normals visibly lose the far micro detail. If they don't, the normal is still being taken from the vertices.
- [ ] Raise the sea state to 1.6: the crests stay lacy, with no flat white slabs.
- [ ] At a grazing view, no pale grey smears appear on the wave backs.
- [ ] Anti-sun horizon: the water blends into the sky with no line.
- [ ] Floating objects ride the crests (`height()` inverted), and the wake arms open at about 19°.
- [ ] Reduced motion holds a composed still, controls still re-render, and the console is clean at 1440×900 and 390×844.

*Source: 3d-ultra-realistic-water (MengTo/Skills)*
