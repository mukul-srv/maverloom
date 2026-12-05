---
tags: [craft, three-scene-water-underwater]
summary: "final checks"
---
Up: [[craft/THREE-SCENE-WATER-UNDERWATER]]

## Verify the underwater light

- [ ] Orbit the camera: the shafts slide against the fish and still converge on the sun. If they move with the lens, they are painted in screen space.
- [ ] With **Ridge web** on, the water turns to haze. Back on sparse peaks, you see distinct beams with dark water between them.
- [ ] With **Painted on screen** on, a pool-floor web covers the water. Inside the march, fine streaks run along each beam.
- [ ] Looking straight at the sun, there is no dark hole.
- [ ] Sweep the sun from 21° to 44°: the convergence point moves off the top edge, and the beams lengthen across the frame.
- [ ] A fish crossing a beam brightens and dims again past it.
- [ ] Reduced motion holds a composed still, the controls still re-render it, and the console is clean at 1440×900 and 390×844.

> In Maverloom: Ridge web and Painted on screen are `uCompare.x` and `uCompare.y` set to 1 (see the reference code).

*Source: 3d-underwater-god-rays (MengTo/Skills)*
