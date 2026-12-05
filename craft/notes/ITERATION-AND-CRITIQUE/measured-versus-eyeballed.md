---
tags: [craft, iteration-and-critique]
summary: "labelling any number in a round; the colour check script"
---
Up: [[craft/ITERATION-AND-CRITIQUE]]

## Measured versus eyeballed

Measured means a command produced the number in this round. Eyeballed means a person or a model judged it. Label every number in ROUNDS.md as one or the other. A similarity percentage is eyeballed unless a command computed it.

Worth measuring:
- Color per region: mean saturation and brightness on a grid, reference against render. This catches "too grey" before the user has to say it.
- Frame time in realtime, seconds per frame in offline rendering, memory.
- The final file: resolution, fps, duration, audio stream.

Color check with Python, Pillow and NumPy. Both images need the same aspect ratio. Change the resize size if it is not 16:9.

```python
# usage: python color_check.py reference.png render.png
import sys
import numpy as np
from PIL import Image

def cells(path, grid=4):
    img = Image.open(path).convert("RGB").resize((256, 144)).convert("HSV")
    hsv = np.asarray(img).astype(float) / 255.0
    h, w = hsv.shape[:2]
    out = []
    for y in range(grid):
        for x in range(grid):
            c = hsv[y * h // grid:(y + 1) * h // grid, x * w // grid:(x + 1) * w // grid]
            out.append((c[..., 1].mean(), c[..., 2].mean()))
    return np.array(out)

d = cells(sys.argv[2]) - cells(sys.argv[1])
for name, col in (("saturation", 0), ("brightness", 1)):
    worst = d[np.abs(d[:, col]).argmax(), col]
    print(f"{name}: mean delta {d[:, col].mean():+.3f}, worst cell {worst:+.3f}")
```

A negative saturation delta means the render is greyer than the reference.

*Source: cook (Leonxlnx/cook)*
