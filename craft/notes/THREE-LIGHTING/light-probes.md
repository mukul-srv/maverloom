---
tags: [craft, three-lighting]
summary: "baked ambient probes"
---
Up: [[craft/THREE-LIGHTING]]

## Light Probes

A probe grid captures the lighting around it and adds it as position-dependent ambient light: `LightProbeGridWebGL` with WebGLRenderer, `LightProbeGrid` with WebGPURenderer (both in `three/addons/lighting/`, with the same arguments).

```javascript
import { LightProbeGridWebGL } from "three/addons/lighting/LightProbeGridWebGL.js";

// A 10 × 4 × 10 volume centered on its position, one probe per world unit along each axis by default
const probeGrid = new LightProbeGridWebGL(10, 4, 10);
probeGrid.position.set(0, 2, 0);
scene.add(probeGrid);
probeGrid.bake(renderer, scene); // bake again when the static lighting changes
```

A grid lights only surfaces inside its volume, so size it to the area. The last three constructor arguments set the probes per axis: `new LightProbeGridWebGL(10, 4, 10, 1, 1, 1)` bakes a single probe, the same ambient light everywhere in the volume. `bake(renderer, scene, { bounces: 1 })` adds a bounce of indirect light. Where grids overlap, the one with the highest `priority` lights the surface.

*Source: threejs-lighting (CloudAI-X/threejs-skills)*
