---
tags: [craft, three-scene-weather]
summary: "particles are correct but nothing moves"
---
Up: [[craft/THREE-SCENE-WEATHER]]

## Float32BufferAttribute copies your array

This one costs an afternoon. The attribute takes a copy of whatever you hand it, so the array you kept a reference to is not the one the GPU reads:

```js
const attr = new THREE.Float32BufferAttribute(pos, 3);
attr.setUsage(THREE.DynamicDrawUsage);
geo.setAttribute('position', attr);
return { pts, pos: attr.array, n };              // keep the attribute's array
```

Symptom: everything is correct, nothing moves, no error anywhere.

*Source: threejs-weather (MengTo/Skills)*
