---
tags: [craft, three-webgpu-scene]
summary: "KTX2 detection ordering"
---
Up: [[craft/THREE-WEBGPU-SCENE]]

## Asset pipeline under WebGPU

The loaders and addons in THREE-ASSET-PIPELINE.md are identical under WebGPURenderer, which renders the loaded materials as node materials by itself (`mesh.material` stays the class GLTFLoader created). One ordering rule: `KTX2Loader.detectSupport(renderer)` needs the renderer's backend, so create the loader after `await renderer.init()`.

*Source: threejs-asset-pipeline (CloudAI-X/threejs-skills)*
