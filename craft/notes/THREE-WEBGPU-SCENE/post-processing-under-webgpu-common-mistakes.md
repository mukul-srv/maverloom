---
tags: [craft, three-webgpu-scene]
summary: "RenderPipeline and effect-node code that draws nothing, draws twice or uses a renamed API"
---
Up: [[craft/THREE-WEBGPU-SCENE]]

## Post-processing under WebGPU: common mistakes

- `import { bloom } from "three/tsl"` → `import { bloom } from "three/addons/tsl/display/BloomNode.js"`: three/tsl exports pass, mrt and renderOutput; the effect nodes live in the addons.
- `new THREE.PostProcessing(renderer)` → `new THREE.RenderPipeline(renderer)`: renamed from PostProcessing in r183; the old name survives only as a deprecated alias that warns.
- `aoPass.distanceFallOff.value = 2` → `aoPass.radius.value = 0.2`: distanceExponent and distanceFallOff are deprecated in r186 and no longer change the AO, so tune radius and scale instead.

*Source: threejs-postprocessing (CloudAI-X/threejs-skills)*
