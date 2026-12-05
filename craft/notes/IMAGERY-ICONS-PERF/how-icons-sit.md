---
tags: [craft, imagery-icons-perf]
summary: "sizes, tiles, shapes"
---
Up: [[craft/IMAGERY-ICONS-PERF]]

## How icons sit

Sizes 16, 20, 24, 28, 32, 36, 40, 48, 56. Nothing animates.

Shapes: `fetch` crops a mark to its measured drawing (2% margin) and gives it a shape class from the cropped proportions:
`ic-wide` (over 1.8:1), `ic-land` (over 1.25:1), `ic-tall` (under 0.8:1: Google Docs, Figma). A tile sizes a landscape mark to 70% of its
width and a portrait one to 68% of its height. The `file` set is not cropped on purpose.

File cards, integration grids and "reads from" lists use real icons at 20 to 40px, never a grey box. A logo keeps its own
proportions and colours.

> In Maverloom: `fetch` is the source's icon tool and the `ic-*` names its classes: crop and size marks by hand to the same proportions.

*Source: taste-skill (Leonxlnx/taste-skill)*
