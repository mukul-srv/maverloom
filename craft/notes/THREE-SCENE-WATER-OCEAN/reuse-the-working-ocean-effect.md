---
tags: [craft, three-scene-water-ocean]
summary: "wiring the waves, ocean, wake and reflection each frame"
---
Up: [[craft/THREE-SCENE-WATER-OCEAN]]

## Reuse the working ocean effect

Copy assets/ocean.mjs. You pass in the project's own `THREE`, and the module does not import a second copy. Before you integrate it, read THREE-SCENE-WATER-OCEAN-REFERENCE.md, which covers the full constants, render order, buoyancy and post.

```js
import { createWaves, bakeOceanDetail, createOcean, createWake, createPlanarReflection } from './ocean.mjs';

const waves = createWaves({ direction: 1.22 });                 // wind heading, radians
const ocean = createOcean(THREE, {
  waves,
  detailTexture: bakeOceanDetail(THREE, renderer),              // baked once, 512²
  skyCube,                                                      // cube rendered from YOUR sky shader
  hazeGLSL: SKY_GLSL + 'vec3 oceanHaze(vec3 d){ return hazeColor(d); }',
  hazeUniforms: skyUniforms,                                    // may include uSunDir
  wake: createWake(THREE, renderer, { shipLength: 34 }),        // optional
  hull: { halfWidths, zMin: -18, zMax: 18, bowZ },              // optional, ship-local metres
});
scene.add(ocean.mesh);
const reflection = createPlanarReflection(THREE, renderer, { layer: 1 });
ocean.setReflection(reflection);

// every frame, in this order
waves.update(dt);                                  // CPU phases, before any height() query
ship.y = waves.height(ship.x, ship.z);             // buoyancy uses the same spectrum
ocean.update({ time, camera, ship: { x, z, fx, fz } });
wake.update(x, z, fx, fz, speed * dt);
reflection.render(scene, camera);                  // before the main pass
renderer.render(scene, camera);                    // into a HalfFloat target, then bloom + ACES
```

> In Maverloom: `assets/ocean.mjs` is the source's module and is not carried whole; its API, frame order and core shader excerpts are in THREE-SCENE-WATER-OCEAN-REFERENCE.md.

*Source: 3d-ultra-realistic-water (MengTo/Skills)*
