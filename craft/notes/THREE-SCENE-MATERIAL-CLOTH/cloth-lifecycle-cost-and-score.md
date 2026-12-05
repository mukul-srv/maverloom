---
tags: [craft, three-scene-material-cloth]
summary: "reduced motion, pausing, frame budget and what the result honestly reaches"
---
Up: [[craft/THREE-SCENE-MATERIAL-CLOTH]]

## Cloth lifecycle, cost and score

### Lifecycle

`prefers-reduced-motion`: render one designed still at `t = 7.3` (gust mid-swell), stop the loop, keep every control live and re-render on change. Pause on `document.hidden`; reset `last` on resume. Clamp `dt` to 1/30 s, cap DPR at 2 and step it down by 0.25 when a 60-frame average exceeds 26 ms. Size from a `ResizeObserver`. Expose no per-frame allocation in the cloth loop: reuse typed arrays and update `position`/`normal` only.

### Cost (measured, headless Chrome for Testing, Apple GPU, 1440×900 at DPR 2)

- Cloth CPU (folds + normals + hems + tabs + fringe): 3.7–4.9 ms at 160×120. Halving the row count (190 → 120) bought −40%, and no fold was lost, because folds vary slowly down the drop.
- Whole frame: 10–11 ms wide, 15 ms macro. The macro's extra 4 ms is the fragment shader (weave + stitch + fbm) over the whole screen, not geometry.
- Boot: 0.8 s to first frame including three 512² weave bakes. Fabric switch 25 ms. Layer toggles 14 ms.
- Not the bottleneck: triangle count, the 2048 shadow map, tabs, fringe (520 strands).

### Score against the rubric (0 = flat coloured plane, 5 = convincing at arm's length, 10 = photographic macro)

Weave structure 7 · Sheen and dye 6.5 · Fold shape and drape 6 (a hanging curtain, not free cloth with self-contact) · Edges, stitches, seams 7.5 · Light transmission 6 · Wear 5.5 · Motion 5.5 (wind is analytic, no collision) · Performance 8. Overall 6.5. What would lift it: real self-collision folds (simulate and bake), fibre halo geometry on wool, a second normal scale for creases.

*Source: 3d-cloth-material (MengTo/Skills)*
