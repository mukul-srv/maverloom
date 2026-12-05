---
tags: [craft, fog-of-war]
summary: "sight blockers and the point-to-point perception API"
---
Up: [[craft/effects/fog-of-war]]

## Obstacle and perception model

Represent a sight blocker as:

```ts
type SightObstacle = {
  id: string;
  x: number;
  z: number;
  radius: number;
  minY: number;
  maxY: number;
  active: boolean;
};
```

The circular XZ footprint is a conservative proxy for walls, pillars, props, and gate segments. The vertical span prevents knee-high cover from blocking an eye-level sight line.

For each ray or segment:

1. Skip inactive obstacles.
2. Expand the radius and vertical span by a small padding.
3. Solve the horizontal ray-circle quadratic.
4. Test both near and far non-negative roots.
5. Evaluate the ray height at each candidate distance.
6. Accept only hits inside the obstacle's vertical span.
7. Return the nearest hit or the requested maximum distance.

Handle these edge cases explicitly:

- a ray with almost no horizontal direction;
- an origin already inside the footprint and vertical span;
- a zero-length point-to-point query;
- a negative range or padding;
- a hit exactly at the target distance;
- inactive gates.

Use one point-to-point API:

```ts
type PerceptionResult = {
  distance: number;
  withinRange: boolean;
  lineOfSightClear: boolean;
  visible: boolean;
};
```

Set `visible = withinRange && lineOfSightClear`. Keep the component booleans because AI, attacks, and telemetry need to distinguish range loss from occlusion.

*Source: implement-fog-of-war (MengTo/Skills)*
