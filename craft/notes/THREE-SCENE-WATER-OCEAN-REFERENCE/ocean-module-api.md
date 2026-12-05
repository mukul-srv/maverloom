---
tags: [craft, three-scene-water-ocean-reference]
summary: "the shape of the waves, ocean, wake and reflection objects"
---
Up: [[craft/THREE-SCENE-WATER-OCEAN-REFERENCE]]

## Ocean module API

All values below come from Pirate Ship Sunset. Units are metres, seconds and linear HDR colour.

| export | returns | notes |
| --- | --- | --- |
| `WAVE_SPECTRUM` | `[L, A, headingDeg, Q][]` | 8 rows, wind-relative headings |
| `createWaves({ direction, spectrum, gravity })` | `{ list, uPhase, time, offX, offZ, amplitude, steepness, setSeaState, update, disp, height }` | CPU twin of the GPU surface |
| `bakeOceanDetail(THREE, renderer, { size })` | `Texture` | RG micro-normal, B foam lattice, A fbm. Tileable, mipmapped, anisotropy ≤ 8, `NoColorSpace` |
| `createOceanGeometry(THREE, { rings, segments })` | `BufferGeometry` | exponential rings; bounding sphere 1e5 so it is never culled |
| `createOcean(THREE, opts)` | `{ mesh, material, uniforms, setReflection, update, dispose }` | `opts`: `waves, detailTexture, skyCube, sunDirection, hazeGLSL, hazeUniforms, wake, hull`, colours, `fogDensity` |
| `createWake(THREE, renderer, { shipLength, span, resolution })` | `{ rt, uniforms, reset, shift, update, dispose }` | R arms, G stern wash, B calm slick, A Kelvin height |
| `createPlanarReflection(THREE, renderer, { layer, clipBias, resolutionScale })` | `{ target, texture, matrix, camera, setSize, render, dispose }` | mirror camera renders only `layer` |

`hazeGLSL` must define `vec3 oceanHaze(vec3 dir)`. It may declare `uSunDir`; when it does not, the module declares it and uses `sunDirection`. Without `hazeGLSL`, haze is one flat colour, `uHazeColor`, which leaves the hard horizon line described in THREE-SCENE-WATER-OCEAN.md.

`wake` and `hull` are compiled in through `#define OCEAN_WAKE` and `#define OCEAN_HULL`. Leave them out for open water with no vessel.

Comparison uniforms for demos: `uFootprint` (1 on, 0 off) and `uPixelNormals` (1 per pixel, 0 per vertex). Ship them at 1.

> In Maverloom: a 3D scene is a Motion 3 set-piece over a page that is complete without it. Keep a poster still in the markup for phones, reduced motion and no WebGL, and load the vendored three.js, not unpkg; colours and type named here are the demo's example. The module itself is not carried; rebuild it from this reference and the excerpts at the end.

*Source: 3d-ultra-realistic-water (MengTo/Skills)*
