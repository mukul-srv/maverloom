---
tags: [craft, three-scene-lighting-wood]
summary: "reduced motion, pausing, resize and the controls"
---
Up: [[craft/THREE-SCENE-LIGHTING-WOOD]]

## Lighting accessibility and lifecycle

- `prefers-reduced-motion`: a designed still (time fixed at 5.2, no sway, no dust drift), rendered on demand; the layer switches and the score still work.
- Pause on `document.hidden` and when the canvas leaves the viewport; `dt` clamped to 1/30 s, and the first frame after a pause has `dt = 0`.
- Size from a `ResizeObserver`; DPR capped at 2; target and dust point size follow it.
- Layer switches are real checkboxes with visible focus; the score is an `aria-live` region.
- Below 820 px the panel moves under the canvas and a score chip sits on it.

> In Maverloom: the layer switches, the score readout and the panel are the source demo's controls.

*Source: 3d-wood-lighting-scorecard (MengTo/Skills)*
