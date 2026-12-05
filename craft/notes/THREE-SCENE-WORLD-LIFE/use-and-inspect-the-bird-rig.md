---
tags: [craft, three-scene-world-life]
summary: "adding the rig to a scene and checking it"
---
Up: [[craft/THREE-SCENE-WORLD-LIFE]]

## Use and inspect the bird rig

The reusable rig accepts your existing Three.js namespace. Add `makeWagtail(THREE).bird` to the scene, then call the returned `pose(seconds, flightWeight)` each frame. The weight ranges from folded (0) to open (1). The returned `eyes` are child objects in the animated head space.

Pause with the wings half open. Inspect the layering from both sides, then watch where the feet meet the stone during a landing. Back the camera out until the silhouette is small. The long tail and pale wing bars should still identify the wagtail. Compare to the wide and perched shots in [Momiji Creek](https://threeui.com/momiji-creek).

*Source: animate-procedural-birds (MengTo/Skills)*
