---
tags: [craft, three-materials]
summary: "debug and depth looks"
---
Up: [[craft/THREE-MATERIALS]]

## MeshNormalMaterial and MeshDepthMaterial

```javascript
// Normals encoded as RGB - debugging and flat illustrative looks
const normals = new THREE.MeshNormalMaterial({ flatShading: false, wireframe: false });

// Depth as grayscale (BasicDepthPacking, the default); RGBADepthPacking packs it for reading back in a shader
const depth = new THREE.MeshDepthMaterial();
```

*Source: threejs-materials (CloudAI-X/threejs-skills)*
