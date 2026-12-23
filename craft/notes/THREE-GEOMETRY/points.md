---
tags: [craft, three-geometry]
summary: "point clouds"
---
Up: [[craft/THREE-GEOMETRY]]

## Points

```javascript
const count = 1000;
const positions = new Float32Array(count * 3).map(() => (Math.random() - 0.5) * 10);
const geometry = new THREE.BufferGeometry();
geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
// sizeAttenuation (default true) shrinks points with depth under a perspective camera: a point spans size * (canvas CSS height / 2) / depth CSS pixels
const material = new THREE.PointsMaterial({ size: 0.1, color: 0xffffff });
const points = new THREE.Points(geometry, material);
scene.add(points);
```

WebGPURenderer draws points at one pixel on both of its backends, whatever the material size; see Geometry under WebGPU in THREE-WEBGPU-TSL.md for the instanced Sprite that restores sizes.

*Source: threejs-geometry (CloudAI-X/threejs-skills)*
