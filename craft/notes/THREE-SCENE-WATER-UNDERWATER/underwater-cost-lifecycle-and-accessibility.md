---
tags: [craft, three-scene-water-underwater]
summary: "frame cost, fixed canvas size, reduced motion and pausing"
---
Up: [[craft/THREE-SCENE-WATER-UNDERWATER]]

## Underwater cost, lifecycle and accessibility

### Cost

Under heavy machine load (load average about 60), headless Chrome on ANGLE Metal rendered the whole Blue Hour frame in 6–10 ms at 2048×1440. That frame includes 2,200 instanced sardines, the water, the 1024×720 march, the screen-space ray pass and the tone map. Skipping the march changed the median by less than the run-to-run noise (about ±2 ms) across 5 alternating rounds of 20 frames, so it is not the bottleneck here. If it shows up in your profile, lower the buffer scale or the step count. The shafts are low frequency, so both mostly cost softness, but measure that before you rely on it.

### Lifecycle and accessibility

- Step the simulation at 30 fps, with each step capped at 0.1 s. Blue Hour renders the aquarium into a fixed 2048×1440 canvas (1600×1125 below 800 px) and cover-fits it, so the march cost doesn't scale with the screen.
- Under `prefers-reduced-motion: reduce`, hold the frame at t = 0 and re-render only when a control changes. The jitter is stable per pixel, so a still frame doesn't crawl.
- Stop on `document.hidden`, and reset the frame clock on `visibilitychange` so the first frame back doesn't integrate the whole pause.

*Source: 3d-underwater-god-rays (MengTo/Skills)*
