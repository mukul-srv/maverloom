---
tags: [craft, three-r3f-drei]
summary: "controls, environment, contact shadows, text, Html, Center, Bounds"
---
Up: [[craft/THREE-R3F-DREI]]

## drei Helpers

drei ships many more helpers than these; only this subset is verified here, and every helper imports from `@react-three/drei`.

Controls: `OrbitControls` constructs the controls class drei bundles, connects it to the event source (the Canvas wrapper by default), updates it every frame before user callbacks, calls `invalidate()` on change (so it works with `frameloop="demand"`) and turns damping on by default. `makeDefault` stores it in `state.controls` (Bounds and other helpers pick it up); `regress` drops the adaptive-performance value while dragging. Props pass straight through to the controls instance.

- `Text` renders SDF text (troika) with layout props `maxWidth`, `textAlign`, `lineHeight`, `letterSpacing`, `characters`; it suspends while the font loads. drei `Center` misplaces it, because its geometry is a unit quad: use `anchorX`, `anchorY` and `position`.
- `Html` projects a DOM node into the scene; `transform` renders it as a 3D-rotated overlay instead of a screen-facing one. `occlude` (`true` or `"raycast"`) hides it while geometry blocks the ray to its anchor, so never anchor it inside a mesh; `occlude="blending"` hides it by depth through a ShaderMaterial (WebGL only). With fiber 9.8, drei 10.7 and React 19.2, an `Html` that mounts in the same commit as a default (WebGLRenderer) Canvas comes up empty, and so does one that remounts with its Canvas; pass `portal` a ref to a DOM element laid over the canvas, which keeps its container fixed: `<div ref={overlay} style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />` after the Canvas, inside a `position: relative` wrapper.

> In Maverloom: no remote fonts. Give `Text` a `font` prop that points at a locally vendored font file; without it current drei releases fetch a default font from a remote host (check the version in use).

*Source: threejs-react-three-fiber (CloudAI-X/threejs-skills)*
