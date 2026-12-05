---
tags: [craft, three-scene-lighting-rubric]
summary: "before scoring a lit-wood render out of 10"
---
Up: [[craft/THREE-SCENE-LIGHTING-RUBRIC]]

## How the rubric scores

Eight items, each 0-10, each built from 2-4 measured sub-metrics. A sub-metric maps to a score through three anchors, `[v@3, v@6, v@9]`, linear between them and beyond, clamped to 0-10. An item's score is the mean of its sub-scores. The anchors below are the numbers in `metrics.js`; if you change one, change it in both places and re-run the baseline and the ablation, or the scores stop meaning anything.

Benchmark for "9": a still from a Kibori station (oiled hinoki on a bench, one window, dust in the beam) that you could not tell from a photograph at a glance. "6" is a competent three.js scene: right colours, lit, nothing wrong, nothing convincing. "3" is a flat-shaded prop.

Scale: 10 study it, 9 a trained eye finds almost nothing, 8 polished with minor nits, 7 a noticeable flaw, 6 works with visible rough edges, 5 mediocre, 3-4 clearly wrong in places, 1-2 barely works.

Every region below is in the frame's own fractions and is projected from world points through the live camera (`KiboriScore.regions()` in the demo). Scoring a different scene means writing that function, not changing the metrics.

> In Maverloom: `metrics.js`, `KiboriScore.regions()` and the demo are the source's measuring harness and are not carried, only the anchors and the mapping function below; use the items as a review checklist, or measure them yourself.

*Source: 3d-wood-lighting-scorecard (MengTo/Skills)*
