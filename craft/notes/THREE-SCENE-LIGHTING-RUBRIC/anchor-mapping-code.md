---
tags: [craft, three-scene-lighting-rubric]
summary: "turning a measured value into a 0 to 10 score"
---
Up: [[craft/THREE-SCENE-LIGHTING-RUBRIC]]

## Anchor mapping code

```js
function anchor(v, a, cap) {      // a = [v3, v6, v9]; cap = [v9 ends, v3 again] for "too much is wrong too"
  if (v == null || !isFinite(v)) return null;
  const [a3, a6, a9] = a;
  let s = (v - a3) / (a6 - a3) <= 1 ? 3 + 3 * (v - a3) / (a6 - a3) : 6 + 3 * (v - a6) / (a9 - a6);
  s = clamp(s, 0, 10);
  if (cap && v > cap[0]) s = Math.min(s, clamp(9 - 6 * (v - cap[0]) / (cap[1] - cap[0]), 0, 9));
  return s;
}
```

> In Maverloom: `clamp` is the usual min/max helper, defined elsewhere in the source file.

*Source: 3d-wood-lighting-scorecard (MengTo/Skills)*
