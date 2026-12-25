---
tags: [craft, three-r3f-drei]
summary: "on-demand rendering, instances, LOD, adaptive resolution"
---
Up: [[craft/THREE-R3F-DREI]]

## Performance

React changes (props, state) invalidate automatically. Never call `setState` in `useFrame` — mutate objects through refs, as the Quick Start in THREE-R3F.md does; a store or `flushSync` covers the rare case the DOM must follow per-frame values.

Adaptive resolution: controls with `regress` drop `performance.current` to `min` (default 0.5) while dragging and restore it after 200 ms; `AdaptiveDpr` sets the pixel ratio to that value times the first ratio the Canvas resolved, so every drag ends at that first ratio. `PerformanceMonitor` samples real frame rates and reports through callbacks — it does not touch the pixel ratio itself. Drive the Canvas `dpr` prop from its callbacks through React state, because the Canvas re-applies that prop whenever it re-renders, which undoes a `setDpr` call made from inside it; keep `AdaptiveDpr` out of that Canvas, or the next drag restores the first ratio over a lowered `dpr`.

*Source: threejs-react-three-fiber (CloudAI-X/threejs-skills)*
