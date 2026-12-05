---
tags: [craft, three-webgpu-scene]
summary: "KTX2 detection ordering"
---
Up: [[craft/THREE-WEBGPU-SCENE]]

## Asset pipeline under WebGPU

The loaders and addons in THREE-ASSET-PIPELINE.md are identical under WebGPURenderer, which renders the loaded materials as node materials by itself (`mesh.material` stays the class GLTFLoader created). One ordering rule: `KTX2Loader.detectSupport(renderer)` needs the renderer's backend, so create the loader after `await renderer.init()`.

```javascript
import * as THREE from "three/webgpu";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { KTX2Loader } from "three/addons/loaders/KTX2Loader.js";
// renderer is an initialized WebGPURenderer (its init() was awaited)
const gltfLoader = new GLTFLoader()
  .setKTX2Loader(new KTX2Loader().detectSupport(renderer));
const gltf = await gltfLoader.loadAsync("model.opt.glb");
scene.add(gltf.scene);
```

*Source: threejs-asset-pipeline (CloudAI-X/threejs-skills)*
