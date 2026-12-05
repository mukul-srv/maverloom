---
tags: [craft, three-scene-material-wood]
summary: "bake size, frame cost, DPR and reduced motion"
---
Up: [[craft/THREE-SCENE-MATERIAL-WOOD]]

## Wood budgets

- Bake once, 1024² RGBA8 with mips (about 5.6 MB GPU), shared by every timber.
- Measured on this Apple GPU in headless Chrome, 13 draw calls and about 2,000 triangles (chamfered boxes, bench, wall) with MSAA on: 1.0 to 1.5 ms per frame at 1440 by 900, 3.4 to 4.5 ms at 2880 by 1800, against 0.65 ms and 4.2 ms for a plain tiled `MeshStandardMaterial`. The procedural shader costs roughly 0.4 ms at 1x on this scene and vanishes into fill cost at 2x. Fill rate (DPR, MSAA) is the lever, not the noise.
- Cap DPR at 2. Bake shadows once when the boards are static. Pause on `document.hidden` and reset the clock. Clamp `dt` to 1/30 s.
- Under `prefers-reduced-motion` skip the slow orbit and snap camera moves; the still is the composed hero view. Controls stay live.

*Source: 3d-wood-material (MengTo/Skills)*
