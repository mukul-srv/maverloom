---
tags: [craft, three-scroll-worlds-architecture]
summary: "renderer configuration, texture roles, PBR setup checks"
---
Up: [[craft/THREE-SCROLL-WORLDS-ARCHITECTURE]]

## Renderer and color pipeline

Configure the renderer before validating materials:

```js
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: quality.antialias,
  alpha: false,
  powerPreference: "high-performance"
});

renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.setPixelRatio(Math.min(devicePixelRatio, quality.dpr));
renderer.shadowMap.enabled = quality.shadows > 0;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
```

Material QA is meaningless until output color space, tone mapping, exposure, environment intensity, and post-processing order are stable.

Use explicit texture roles:

```js
baseColor.colorSpace = THREE.SRGBColorSpace;
emissiveMap.colorSpace = THREE.SRGBColorSpace;

normalMap.colorSpace = THREE.NoColorSpace;
roughnessMap.colorSpace = THREE.NoColorSpace;
metalnessMap.colorSpace = THREE.NoColorSpace;
aoMap.colorSpace = THREE.NoColorSpace;
```

If the Three.js version predates `colorSpace`, use the equivalent `encoding` API and pin that version locally. Do not mix examples from different Three.js releases.

### PBR setup checks

- Duplicate the primary UV set into `uv2` when an AO map requires it and the asset lacks one.
- Process HDR environments through `PMREMGenerator` and dispose the source texture and generator after assignment.
- Keep `normalScale` conservative, often `.25–.8` depending on authoring strength.
- Use `alphaTest` for foliage and fences when soft transparency is unnecessary.
- Use `polygonOffset`, render order, or a decal library deliberately; random `z` offsets eventually flicker.
- Keep transmission/refraction surfaces rare and small. They may require the scene color and multiply full-frame cost.

> In Maverloom: on current three.js use `THREE.PCFShadowMap`; `PCFSoftShadowMap` is deprecated from r182 (see THREE-LIGHTING.md). On current three.js an AO map samples `uv` unless `texture.channel` is set, and an equirect HDR can be assigned directly with `mapping` set (see THREE-TEXTURES.md and THREE-LIGHTING.md).

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
