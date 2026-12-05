---
tags: [craft, three-scene-world-retrofuturistic]
summary: "comparing the built scene with its reference and deciding what to change next"
---
Up: [[craft/THREE-SCENE-WORLD-RETROFUTURISTIC]]

## Close the reference loop

Save one fixed route station, camera, watch and simulation time. Capture the playable scene and compare it with the reference at the same crop. Rank the largest visible differences in framing, lighting, materials and detail. Change the cause of the first mismatch, then repeat the fixed view **and** drive past it. Keep a second angle to catch fixes that only work in the target frame.

On release, inventory runtime bytes by category. Procedural geometry still uses textures, baked lighting, reflection data, character assets and audio. Measure the packaged artifact and identify any bundled older cast or LODs with no runtime users before removing them.

> In Maverloom: "the playable scene" is the scene running in the page, and "on release" is the hand-over build; the pipeline publishes nothing. Removing bundled assets is the owner's decision.

*Source: build-retrofuturistic-3d-worlds (MengTo/Skills)*
