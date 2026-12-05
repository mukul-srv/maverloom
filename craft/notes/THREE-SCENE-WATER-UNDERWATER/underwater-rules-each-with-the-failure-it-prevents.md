---
tags: [craft, three-scene-water-underwater]
summary: "shafts turn to haze, a wedge fills the frame, the sun has a dark hole"
---
Up: [[craft/THREE-SCENE-WATER-UNDERWATER]]

## Underwater rules, each with the failure it prevents

These came from A/B renders of the Blue Hour frame: the same camera, the same frozen fish, one change at a time.

- **Shape the swell into sparse peaks, not ridges.** `1 − |swell|` makes a web of thin sheets, and a ray that crosses many sheets averages them into flat haze. On a frozen frame the ridge web raised the mean brightness of the water by 20% and halved the contrast between pixel columns, from 0.247 to 0.118. The demo's **Ridge web** switch shows it.
- **Start the march 4 units out.** Starting at 1.5 units, a shaft passing over the camera filled a quarter of the frame with one bright wedge. Weight the samples by `exp(−0.06t)`: the near ones smear least, so they hold the beam edges.
- **Merge the shafts into the sun's glow as the ray points at it.** Looking straight up one column, the integral is a single swell value. Where the camera sat between shafts, that left a dark hole on the sun. `mix(total, 0.16, μ^28)` closes it.
- **Integrate the caustic web inside the march.** Sampled 4 times at full resolution instead, the web reads as a pool floor painted over the water. Inside the 26-step march at half resolution, it becomes fine streaks that run along each beam. The demo's **Painted on screen** switch shows it.
- **Turn down any uniform glow already in the frame.** Blue Hour's corona and screen-space ray pass lit the top of the frame evenly. The first shafts barely showed in the composite at about the gain that later shipped. They read only after the corona was halved and the radial pass cut from 0.82 to 0.25, so the shafts carry the light and the gaps stay dark.
- **Judge the gain on the composed page, not the raw canvas.** Gain 2.2 looked right on the canvas. On the page, where the canvas sits at 82% opacity under a darkening CSS shade, the same frame showed almost nothing. 3.6 survives the page.
- **Lift the sun above the top edge for full-frame beams.** At 21° the sun sits in frame: the convergence point is a glow and the beams are short. Between 30° and 44° it clears the top edge, and the beams fan down the whole frame. The demo's **Sun** slider sweeps it.
- **Declare each uniform once per shader.** `LIGHT_GLSL` declares its own uniforms (`uSurfaceY`, `uShaftScale`, `uShaftFloor`, `uCompare`) and expects the host to declare `uSunDirection` before it. Declaring one twice is a compile error, and the material quietly draws nothing.

> In Maverloom: Blue Hour is the source's aquarium scene. The Ridge web, Painted on screen and Sun controls are its demo's switches; the first two are `uCompare.x` and `uCompare.y` in the reference code.

*Source: 3d-underwater-god-rays (MengTo/Skills)*
