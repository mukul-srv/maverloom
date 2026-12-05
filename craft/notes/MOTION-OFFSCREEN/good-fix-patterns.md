---
tags: [craft, motion-offscreen]
summary: "patterns that hold up"
---
Up: [[craft/MOTION-OFFSCREEN]]

## Good fix patterns

- Section-level `is-offscreen` plus element-level `is-offscreen` for long sections where below-the-fold child animations can still run.
- Shared visibility selector constants per route, such as `COURSES_PAGE_ANIMATION_VISIBILITY_SELECTOR`.
- `IntersectionObserver` thresholds around `0.01` for animation gating.
- Direct RAF loop control for WebGL/canvas effects; CSS `animation-play-state` cannot pause JavaScript render loops.
- Frame delta caps for physics loops that resume after a paused or delayed frame.
- Captured cleanup nodes for React refs used by GSAP/WebGL effects.
- `isDisposed` guards for image/video/texture/data loaders that may resolve after unmount.
- Short idle and route-cycle probes to catch accumulating DOM nodes, canvases, iframes, or unreleased media.

*Source: optimize-web-animations (MengTo/Skills)*
