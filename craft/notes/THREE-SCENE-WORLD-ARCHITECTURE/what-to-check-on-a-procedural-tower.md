---
tags: [craft, three-scene-world-architecture]
summary: "final checks"
---
Up: [[craft/THREE-SCENE-WORLD-ARCHITECTURE]]

## What to check on a procedural tower

- Orbit a full turn at ground level. Missing walls are inverted winding; long bars flying out of faces are a rotation sign error on face-mounted boxes.
- Scrub the timeline slowly through every stage. The cap should stay inside the walls at every height, and never poke out at the corners.
- Look at the roof from directly above once. Overshooting tiles and NaN panels only show from there.
- Switch styles ten times. If memory climbs, you are not disposing the previous group's geometries.
- Count draw calls per style. If one style is triple the others, a material is not shared.

*Source: threejs-towers (MengTo/Skills)*
