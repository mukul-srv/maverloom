---
tags: [craft, three-post]
summary: "bloom on marked objects only"
---
Up: [[craft/THREE-POST]]

## Selective Bloom

Bloom only meshes marked with a layer: paint everything else black for a bloom-only composer that renders off screen, then mix its texture into a final composer that renders the clean scene. `scene.background` is not a mesh: set it to `null` around `bloomComposer.render()`, or it is added to the final image a second time; on resize, call `setSize` on both composers.

*Source: threejs-postprocessing (CloudAI-X/threejs-skills)*
