---
tags: [craft, three-scroll-worlds-architecture]
summary: "state channels, interpolation types, update order"
---
Up: [[craft/THREE-SCROLL-WORLDS-ARCHITECTURE]]

## World-state interpolation

Use named state channels:

```js
const channels = {
  key: value => { key.intensity = value; },
  fog: value => { scene.fog.density = value; },
  core: value => {
    coreMaterial.emissiveIntensity = value;
    coreGlow.material.opacity = smoothstep(0.2, 1, value);
  },
  foliage: value => { foliageWindTarget = value; }
};
```

Resolve adjacent chapter values and interpolate once. Do not let every object compare raw progress to arbitrary thresholds.

Use the correct interpolation type:

- scalar/vector: linear or smoothstep;
- color: interpolate in the intended working space, checking luminance through the grade;
- quaternion: spherical interpolation;
- visibility: opacity or an occluded swap window;
- animation: mixer weight crossfade;
- discrete interaction availability: exact progress range, no damping.

Keep update order stable:

1. read exact scroll and input targets;
2. update damped progress and local input rigs;
3. resolve camera and world state;
4. update animation mixers, simulations, and particles;
5. update interaction proxies and DOM state;
6. render post-processing passes;
7. sample performance.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
