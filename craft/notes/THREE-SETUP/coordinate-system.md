---
tags: [craft, three-setup]
summary: "axis conventions"
---
Up: [[craft/THREE-SETUP]]

## Coordinate System

Right-handed, +Y up: +X right, +Y up, +Z toward the viewer. A camera at the origin with no rotation looks down −Z.

```javascript
const axesHelper = new THREE.AxesHelper(5); // red X, green Y, blue Z; 5 = axis length
scene.add(axesHelper);
```

*Source: threejs-fundamentals (CloudAI-X/threejs-skills)*
