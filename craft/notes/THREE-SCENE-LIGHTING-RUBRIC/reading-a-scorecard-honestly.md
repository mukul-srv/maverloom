---
tags: [craft, three-scene-lighting-rubric]
summary: "deciding what a number means and when to stop"
---
Up: [[craft/THREE-SCENE-LIGHTING-RUBRIC]]

## Reading a scorecard honestly

- These are proxies. Two things a metric cannot see: whether the object reads as the thing it is (a plaque, not a tray), and whether a lighting choice is tasteful. For those, hand the captures to a fresh judge who has not seen the numbers and take the lower of the two scores.
- The ablation in the scorecard is the check on the metrics themselves. A layer that does not move any item it should move, or whose removal *raises* the total, means the metric is measuring the wrong thing or the layer is not earning its cost. In the demo, turning the studio reflections off raised the total by 0.14 (they lift the shadows); that is reported, not tuned away.
- A score is only comparable at the same size and DPR. The demo scores 8.8 at 1440x900 x1 and 8.7 at x2 (more texels, but the dust specks are finer than the 7 px window).
- Stop when every item reaches the target or one plateaus for a reason outside the task. The demo's specular item plateaus at 6.5-7.4: the sheen is broad, not a distinct highlight, and the two levers that add one (clearcoat over a window that fills the board, and anisotropy) veiled the grain or smeared the carving in a 2x crop, so they were rejected on sight.

*Source: 3d-wood-lighting-scorecard (MengTo/Skills)*
