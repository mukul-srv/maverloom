---
tags: [craft, iteration-and-critique]
summary: "before the first comparison"
---
Up: [[craft/ITERATION-AND-CRITIQUE]]

## The harness: fixed shots and side by side

Build these once so every round is cheap to check:
- a camera preset per shot from `SHOTS.md`
- a still renderer that writes `stills/rNN/S01.png` and so on, using the offline quality path
- a side-by-side script: reference left, render right, same height
- the color check from Measured versus eyeballed (above)
- for video: a contact sheet renderer and a short clip renderer

> In Maverloom: for a site, a shot is one page state at a fixed viewport; the side-by-side image puts the reference left and the build right at the same height.

*Source: cook (Leonxlnx/cook)*
