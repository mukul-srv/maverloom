---
tags: [craft, three-scene-lighting-rubric]
summary: "iterating a render toward a target score"
---
Up: [[craft/THREE-SCENE-LIGHTING-RUBRIC]]

## Scoring loop

1. Serve the page, `npm i playwright-core`, run `node references/scorecard.mjs` (`--url`, `--size 1440x900`, `--dpr 1`, `--target 8`, `--no-ablate`, `--sync`). It captures headless, freezes time, scores the eight items in the rubric above, ablates each layer and writes JSON; exit code 1 if any item is short.
2. Score the baseline before changing anything (all layers off: 3.7 here) and keep the file. The ablation is the check on the metrics: a layer whose removal raises the total is either measured wrongly or not earning its cost.
3. Fix the lowest item's cheapest sub-metric first, re-run at the same size and DPR, and keep only what the picture confirms. Look at a 2x crop after every metric-driven change; three of this demo's "improvements" raised a number and made the board look worse (full-board clearcoat, anisotropy 0.3, per-pixel tone gain 2.4) and were reverted.
4. For a score that means "looks right", hand the captures and the rubric to a fresh judge that has not seen the numbers, and take the lower of the two.
5. Report honestly. Demo, 1440x900 x1: 8.8 average; grain 8.1, key/fill 10, shadows 9.6, shafts 8.0, rays 8.8, tone 9.8, texture 9.7, specular 6.5 (short of 8: the sheen is broad, not a distinct highlight, and the fixes that added one damaged the grain). At DPR 2 the specular item is 7.4 and shafts 7.3 (dust specks finer than the measuring window).

> In Maverloom: `references/scorecard.mjs` in step 1 is the source's headless scoring script and is not carried; capture at a fixed size and DPR and score against the rubric by eye or with your own measurement. The owner sets the target and reviews each round at the gate; nothing iterates unattended.

*Source: 3d-wood-lighting-scorecard (MengTo/Skills)*
