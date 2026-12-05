---
tags: [craft, fog-of-war-2]
summary: "radial, wall boundary and opacity assertions"
---
Up: [[craft/effects/fog-of-war-2]]

## Fog math tests

Keep the math callable outside WebGL.

### Radial visibility

Assert:

- a point well inside the clear radius has visibility `1`;
- a point between clear and vision radii is strictly between `0` and `1`;
- a point outside vision radius has visibility `0`.

### Wall boundary

For a known wall hit distance, assert:

- visibility before the wall exceeds visibility at the feather;
- feather visibility exceeds visibility behind the wall;
- sufficiently far behind the wall reaches zero obstacle visibility.

### Opacity composition

Assert:

- clear inner-space opacity is `0`;
- wall-edge opacity is above clear opacity;
- behind-wall opacity exceeds wall-edge opacity;
- behind-wall opacity stays restrained;
- beyond-range opacity equals maximum opacity;
- angular softness remains large enough to prevent spokes;
- obstacle darkness remains bounded.

For the proven Vesperfall calibration, behind-wall opacity should remain at or below `0.14`, while the outer radial boundary reaches `0.38`.

*Source: implement-fog-of-war (MengTo/Skills)*
