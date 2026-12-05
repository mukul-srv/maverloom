---
tags: [craft, fog-of-war]
summary: "ground reconstruction, radial and obstacle fog, composition"
---
Up: [[craft/effects/fog-of-war]]

## Full-screen overlay

Use a plane spanning clip space:

```glsl
gl_Position = vec4(position.xy, 0.0, 1.0);
```

For each of the four NDC corners:

1. Unproject a near point at `z = -1`.
2. Unproject a far point at `z = 1`.
3. Intersect the segment with a horizontal plane at the player's current ground Y.
4. Store the resulting world XZ coordinate in a uniform.

In the fragment shader, bilinearly interpolate the four ground corners from the plane UV. Compute:

```glsl
vec2 offset = worldXZ - playerWorldXZ;
float distanceToPlayer = length(offset);
float angle = fract(atan(offset.y, offset.x) / TWO_PI + 1.0);
```

### Radial component

Keep the inner radius clear, then fade visibility to zero at the player vision radius:

```text
radialVisibility = 1 - smoothstep(clearRadius, visionRadius, distance)
radialFog = 1 - radialVisibility
```

### Obstacle component

Sample the lookup distance at the fragment angle and feather around that hit distance:

```text
obstacleVisibility =
  1 - smoothstep(hitDistance - edgeSoftness,
                 hitDistance + edgeSoftness,
                 distance)
```

Use five angular taps around the fragment angle:

```text
offsets: -2, -1, 0, +1, +2
weights: .08, .24, .36, .24, .08
```

Choose the angular step as the larger of one texture texel and a world-space softness projected to angular space:

```text
max(1 / rayCount,
    angularSoftness / max(distanceToPlayer, 2) / (2 * TWO_PI))
```

This widens angular smoothing near the player, where sparse rays create the most obvious spokes, while keeping distant boundaries legible.

### Composition

Use:

```text
obstacleFog = (1 - obstacleVisibility) * obstacleDarkness
alpha = maximumOpacity * max(radialFog, obstacleFog)
```

Do not use the original hard composition:

```text
alpha = maximumOpacity * (1 - min(radialVisibility, obstacleVisibility))
```

The hard composition gives wall occlusion the same darkness as the outer radial boundary and exposes each angular ray as a dark wedge.

Configure the overlay:

- transparent;
- depth test off;
- depth write off;
- tone mapping off;
- frustum culling off;
- very late render order;
- one geometry and one shader material.

*Source: implement-fog-of-war (MengTo/Skills)*
