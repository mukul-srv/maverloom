---
tags: [craft, three-scene-weather]
summary: "whitening the ground over time"
---
Up: [[craft/THREE-SCENE-WEATHER]]

## Falling snow and settled snow are two variables

The one people forget. Track what has already landed on its own slow timer, rising while snow falls and melting back when the weather turns:

```js
snowPack += (target - snowPack) * (target > snowPack ? dt / 24 : dt / 13);
```

Then let it keep whitening the ground, the stones and the grass for as long as it falls. Arriving in snow and standing in it for a minute should not look the same.

If the surface colour is mixed inside a shader — instanced grass usually is — the material colour cannot reach it. Give that mix its own uniform, and let snow lie on the tips first and work down:

```glsl
gBase = mix(gBase, vec3(0.60, 0.65, 0.72), uSnow * 0.86);
gTip  = mix(gTip,  vec3(0.90, 0.94, 1.00), uSnow);
```

*Source: threejs-weather (MengTo/Skills)*
