---
tags: [craft, three-lighting]
summary: "fill lights"
---
Up: [[craft/THREE-LIGHTING]]

## Ambient and Hemisphere

```javascript
// AmbientLight(color, intensity) — a flat multiplier on every lit material
const ambient = new THREE.AmbientLight(0x404040, 0.5);
scene.add(ambient);

// HemisphereLight(skyColor, groundColor, intensity)
const hemi = new THREE.HemisphereLight(0x87ceeb, 0x8b6f47, 0.6);
scene.add(hemi);
```

*Source: threejs-lighting (CloudAI-X/threejs-skills)*
