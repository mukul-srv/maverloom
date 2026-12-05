---
tags: [craft, fog-of-war]
summary: "the one-row distance texture"
---
Up: [[craft/effects/fog-of-war]]

## Angular visibility lookup

Allocate a `Float32Array` with one element per ray. For index `i` of `N`:

```ts
const angle = (i / N) * Math.PI * 2;
const directionX = Math.cos(angle);
const directionZ = Math.sin(angle);
```

Cast from the player's eye height with zero vertical direction. Store the first obstacle distance or player vision radius.

Encode the normalized distances into a one-row `THREE.DataTexture`:

- pixels: `Uint8Array`;
- format: `THREE.RedFormat`;
- type: `THREE.UnsignedByteType`;
- min and mag filter: `THREE.LinearFilter`;
- horizontal wrap: `THREE.RepeatWrapping`;
- vertical wrap: `THREE.ClampToEdgeWrapping`;
- mipmaps: disabled.

Horizontal repeat wrapping makes the `0/2π` seam continuous. Linear filtering interpolates adjacent ray distances but does not remove all spoke artifacts on its own.

Reuse the array, pixels, and texture. Set `needsUpdate` only after rewriting pixels.

*Source: implement-fog-of-war (MengTo/Skills)*
