---
tags: [craft, three-lighting]
summary: "baked ambient probes"
---
Up: [[craft/THREE-LIGHTING]]

## Light Probes

```javascript
import { LightProbeGenerator } from "three/addons/lights/LightProbeGenerator.js";

// Bake ambient spherical harmonics from what a cube camera sees
const cubeCamera = new THREE.CubeCamera(0.1, 100, new THREE.WebGLCubeRenderTarget(256));
cubeCamera.update(renderer, scene);

const lightProbe = await LightProbeGenerator.fromCubeRenderTarget(renderer, cubeCamera.renderTarget);
scene.add(lightProbe);
```

`LightProbeGenerator.fromCubeTexture(cubeTexture)` derives one synchronously from an already-loaded cube texture. For position-dependent ambient, bake a 3D grid instead: `LightProbeGridWebGL` with WebGLRenderer, `LightProbeGrid` with WebGPURenderer (`three/addons/lighting/`). Under WebGPURenderer, build the cube render target with `CubeRenderTarget` from `three/webgpu`.

```javascript
import { LightProbeGridWebGL } from "three/addons/lighting/LightProbeGridWebGL.js";

// A 10 × 4 × 10 volume centered on its position, size + 1 probes per axis by default
const probeGrid = new LightProbeGridWebGL(10, 4, 10);
probeGrid.position.set(0, 2, 0);
scene.add(probeGrid);
probeGrid.bake(renderer, scene); // bake again when the static lighting changes
```

*Source: threejs-lighting (CloudAI-X/threejs-skills)*
