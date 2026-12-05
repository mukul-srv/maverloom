---
tags: [craft, three-scroll-worlds-runtime]
summary: "how the example reaches depth, with transferable lessons"
---
Up: [[craft/THREE-SCROLL-WORLDS-RUNTIME]]

## Worked example: Detail and surface implementation

Kage reaches depth through several coordinated systems rather than a single texture overlay:

| system | reference treatment | transferable lesson |
| --- | --- | --- |
| Sky and ridge | Procedural `CanvasTexture` plates, dark silhouette layers, and exponential fog | Separate distant planes and control whether each participates in fog; a black ridge with the wrong fog flag becomes a pale band |
| Temple | Standard materials for timber, tile, gold hardware, and ground; emissive/basic paper and shoji layers | Use PBR where light response carries form, and unlit/emissive layers where a practical must stay luminous |
| Moon and lantern glow | Textured discs/sprites plus restrained additive glow | Coordinate visible emitter, glow, and nearby light instead of asking bloom to create the lamp |
| Trees and leaves | Instanced foliage with seeded placement and restrained material variation | Spend geometry on silhouette clusters while keeping draw calls bounded |
| Grounding | Rough dark platforms, rocks, stairs, grass, fog, and contact shadows | Layer medium-scale contact details before adding tiny particles |
| Foreground | Alpha WebP cut-outs parked in sections and moved into a fixed viewport host | Treat cut-outs as near-plane scenery, not rectangular content cards |
| Finish | ACES-style exposure, restrained bloom/post, film grain, haze, and cold/warm contrast | Compose the unprocessed frame first; use finish effects to unify depth and material response |

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
