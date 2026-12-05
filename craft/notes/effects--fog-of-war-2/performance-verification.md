---
tags: [craft, fog-of-war-2]
summary: "what to confirm while moving near obstacles"
---
Up: [[craft/effects/fog-of-war-2]]

## Performance verification

Verify:

- one renderer and one animation loop;
- stable draw-call increase from a single overlay;
- fixed texture width;
- no frame-loop geometry, material, texture, or renderer construction;
- CPU visibility recalculation no more often than the movement/time gate;
- camera and player uniforms still update smoothly between lookup refreshes;
- desktop and mobile ray counts remain bounded;
- disposal removes GPU resources;
- no post-processing was added only for fog.

Profile while moving near obstacle-dense areas. A stationary empty scene is not representative.

*Source: implement-fog-of-war (MengTo/Skills)*
