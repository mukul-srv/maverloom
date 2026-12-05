---
tags: [craft, three-scene-world-painterly]
summary: "starting a walkable environment that must read far and near"
---
Up: [[craft/THREE-SCENE-WORLD-PAINTERLY]]

## Painterly realism: establish the shot

A vermilion gate frames a pale valley. Honey-colored boards lead to a dark timber doorway. From across the ravine, the bridge reads as one red stroke. From a step away, you can follow a peg through a board to the beam carrying it. Build for both distances. The painterly quality comes from the arrangement of light, color and silhouettes. The sense of reality comes from what the player can walk around, under and across.

1. Choose the player's entrance, destination and route. Block them in with simple meshes. At Kasumidera the torii frames the uphill steps, with the pagoda offset and sky visible around its roof. Keep a strip of bright valley between the middle and far ridges.
2. Save the entrance camera, lens, sun direction, exposure and time. Use separate inspection cameras for the bridge rail, nearest cliff and eaves. Restore the entrance for the playable handoff.
3. Capture the live blockout. For the art target, give that frame to Seedream 5.0 Pro and ask it to preserve the silhouettes, crop and sunlight. Make the color decision explicit. Kasumidera kept worn vermilion, honey-brown hinoki, ochre stone and green fir needles. Keep both the approved reference and a baseline game frame.

> In Maverloom: a 3D scene is a Motion 3 set-piece over a page that is complete without it. Keep a poster still in the markup for phones, reduced motion and no WebGL, and load the vendored three.js, not unpkg; colours and type named here are the demo's example. The temple setting and its palette are the source project's example; a generated art target is optional and the owner approves it.

*Source: 3d-kasumidera-ultra-realism (MengTo/Skills)*
