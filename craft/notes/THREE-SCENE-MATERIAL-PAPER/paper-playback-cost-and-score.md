---
tags: [craft, three-scene-material-paper]
summary: "reduced motion, pausing, memory and what the result honestly reaches"
---
Up: [[craft/THREE-SCENE-MATERIAL-PAPER]]

## Paper playback, cost and score

### Playback and lifecycle

The demo idles with a slow camera sway; `prefers-reduced-motion` renders one composed still and only re-renders on control input. It pauses on `document.hidden` and resets its time base on resume, clamps `dt` to 1/30 s, caps device pixel ratio at 2, sizes from a `ResizeObserver`, and eases back-light and macro with `1 - exp(-dt*k)`. Controls are real radios, checkboxes and ranges with focus rings and a live status line.

### Cost (measured, 1440x900 headless Chrome on Metal, DPR 1)

Idle sway about 85 fps; 325k triangles in 7 draw calls (front plus three layers is 4x81k); stock switch rebuilds in about 320 ms (masks 4 canvases, bake, geometry); macro window in about 150 ms. GPU memory about 100 MB (base target 40, macro target 25, masks 33). What costs: the four mask canvases and the tens of thousands of fray strokes. What does not: the bake pass and the normal taps. The cheap lever: base density (`PPU_B`); 660 px/unit halves memory and keeps overview sharp.

### Self-score against the anchored rubric (0 = flat plane, 5 = tileable noise texture, 8 = directional fibre with real edge, 10 = passes a macro test against a photograph)

| item | score | why |
| --- | --- | --- |
| fibre structure | 8 | warped, rotating strands, two scales; no fibre cross-overs in depth |
| deckle edge | 8 | four independent tears, fray fibres, feather strip; fibres do not shadow |
| thickness | 6 | three stepped layers; steps show at extreme rake, no cross-section fibres |
| translucency | 8 | formation-driven, stems, amber sun patch; no scattering blur by thickness |
| curl and crease | 6 | roll is convincing, crease reads faint at overview |
| ink | 6 | fibre wicking narrow; no pooling at stroke ends |
| aged edges and shadow | 6 | toast and foxing good; shadow on the wall is a hard shape |
| texel density | 8 | 22.8 px/mm in macro, 7.3 px/mm overview |

*Source: 3d-paper-material (MengTo/Skills)*
