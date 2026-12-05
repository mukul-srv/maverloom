---
tags: [craft, three-scroll-worlds-runtime]
summary: "reference waypoints and how they are interpolated"
---
Up: [[craft/THREE-SCROLL-WORLDS-RUNTIME]]

## Worked example: Camera table

These are the reference Kage waypoints. Adapt only after preserving the same composition at the target aspect ratios.

```js
const CAM = [
  { p: [ 0.0,  4.05,  13.6], t: [ 0.0,  6.60, -18.0], fov: 36 },
  { p: [-5.6,  2.35,  11.6], t: [ 1.2,  5.60, -14.0], fov: 48 },
  { p: [ 1.2,  3.60,   2.2], t: [-0.6,  7.50, -22.0], fov: 40 },
  { p: [ 5.2,  2.10,  -3.4], t: [-2.6,  7.00, -20.0], fov: 46 },
  { p: [ 0.0,  7.60, -16.0], t: [ 0.0, 13.00, -40.0], fov: 42 },
  { p: [ 0.0, 10.50, -20.0], t: [ 0.0,  3.00, -34.0], fov: 46 }
];
```

Create two Catmull–Rom curves: one through positions and one through targets. Interpolate FOV per segment. On a tall viewport, step backward along the view direction and open FOV slightly; do not simply crop the wide composition.

> In Maverloom: these waypoints belong to the example scene; a project composes its own endpoints.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
