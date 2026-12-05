---
tags: [craft, motion-performance]
summary: "GPU, blur, shadows and reflow"
---
Up: [[craft/MOTION-PERFORMANCE]]

## Performance rules for effects

### Animate the right properties
Prefer:
- `transform` (translate/scale/rotate)
- `opacity`

Avoid (unless necessary):
- width/height/top/left
- expensive filters on large areas

### Respect the GPU
- Clamp device pixel ratio in heavy canvases (1–2)
- Keep blur subtle and small
- Avoid many simultaneous animated shadows

### Reduce reflows
- Don’t measure layout every frame.
- For scroll effects, use a library that batches reads/writes.

*Source: animation-systems (MengTo/Skills)*
