---
tags: [craft, three-scene-water-harbour]
summary: "final checks on attachment, weather, wake and cost"
---
Up: [[craft/THREE-SCENE-WATER-HARBOUR]]

## Verify harbour water from the player's cameras

- Pause beside a pile and switch between the quay and waterline views. Check the attachment at the water, then follow a rooftop sign down to its broken reflection. A sign that slides across the whole surface points to a constant UV offset or an incorrect mirror matrix.
- Compare calm, rain and squall at a fixed time. Inspect both the near water and a distant strip. Step the clock to see rain rings expand. Orbit along the bank to catch repeated tiles or specular shimmer.
- Steer a curve, stop and respawn. The old wake should remain on the curve, fade after roughly six seconds and clear on respawn. Check bow and stern from the side for hovering or dipping through the surface.
- Profile the reflection pass and the water draw on the target device. Record resolution, device pixel ratio and frame-time percentiles during weather and camera changes. Tune the mirror size, visible lamp count and wake bounds before cutting the near-water detail that the player can see.

*Source: 3d-harbour-water (MengTo/Skills)*
