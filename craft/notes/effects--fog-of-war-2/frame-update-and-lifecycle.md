---
tags: [craft, fog-of-war-2]
summary: "what updates every frame, the state gate and teardown"
---
Up: [[craft/effects/fog-of-war-2]]

## Frame update and lifecycle

On every enabled frame:

1. Update overlay visibility.
2. Update the player XZ uniform.
3. Update camera matrices.
4. Recompute the four ground-plane corner uniforms.
5. Accumulate non-negative delta time.
6. Recompute angular distances if the player moved at least `0.08` units or `0.08` seconds elapsed.
7. Normalize, quantize, and upload the lookup.

Update the player and camera uniforms even when the CPU lookup is throttled. The overlay still has to follow camera and player motion smoothly.

Enable fog only when all gameplay conditions pass. The proven state gate requires:

- menu hidden;
- inventory closed;
- no review mode;
- game state playing;
- no active stage transition.

Hide the overlay at the start of the frame before early menu or capture rendering. This prevents a previously enabled frame from appearing over a transparent character-select render.

Keep atmospheric `THREE.Fog` or `THREE.FogExp2` separate. Atmospheric fog affects world materials by distance from the camera; fog of war is a player-centered visibility mask.

On teardown:

- remove the overlay from the scene;
- dispose geometry;
- dispose shader material;
- dispose data texture.

*Source: implement-fog-of-war (MengTo/Skills)*
