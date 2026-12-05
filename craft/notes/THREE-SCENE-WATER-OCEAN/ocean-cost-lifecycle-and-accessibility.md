---
tags: [craft, three-scene-water-ocean]
summary: "frame cost, adaptive resolution, reduced motion and pausing"
---
Up: [[craft/THREE-SCENE-WATER-OCEAN]]

## Ocean cost, lifecycle and accessibility

### Cost

The ocean mesh is 167,600 triangles. Its fragment shader runs the 8-wave loop once per pixel, plus 6 texture taps, 1 cube tap and 1 planar tap. The planar pass re-renders the reflection layer at half resolution. Under heavy machine load, headless Chrome ran the whole Pirate Ship Sunset scene in 10–13 ms per frame at 1440×900. Hiding the ocean or skipping the reflection pass each changed that by less than the run-to-run noise (about ±2 ms), so neither is the bottleneck. The reference's lever is adaptive resolution: DPR is capped at 1.6, and a resolution scale of 0.6–1.0 steps down when the 60-frame average passes 26 ms and back up below 14.5 ms.

### Lifecycle and accessibility

- Clamp `dt` to 1/20 s. The reference also rebases the world every 1200 m, shifting the ship, wake, particles, camera and `waves.offX/offZ` together.
- Under reduced motion, stop simulation time and keep rendering until the intro fade finishes, then hold the frame. Re-render only when a control changes.
- Pause with the tab: `setAnimationLoop` stops when the page is hidden, and the `dt` clamp absorbs the gap when it resumes.

*Source: 3d-ultra-realistic-water (MengTo/Skills)*
