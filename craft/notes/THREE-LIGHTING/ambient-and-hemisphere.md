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

Both also add specular reflections to MeshStandardMaterial and MeshPhysicalMaterial, so either one is enough to light a metal, which a directional light alone leaves black outside its highlight. Next to a `scene.environment` they reflect on top of it: lower their `intensity` when they only serve as fill.

*Source: threejs-lighting (CloudAI-X/threejs-skills)*
