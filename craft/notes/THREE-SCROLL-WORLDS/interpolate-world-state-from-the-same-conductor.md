---
tags: [craft, three-scroll-worlds]
summary: "light, fog and state between chapters"
---
Up: [[craft/THREE-SCROLL-WORLDS]]

## Interpolate world state from the same conductor

Resolve the adjacent chapters once per frame and interpolate their declared values:

```js
const { a, b, t } = segmentState(rig.smooth);
moon.scale.setScalar(lerp(a.world.moon, b.world.moon, t));
key.intensity = lerp(a.world.key, b.world.key, t);
scene.fog.density = lerp(a.world.fog, b.world.fog, t);
```

Prefer continuous physical change: occlusion, material blend, animation mixer weight, light, fog, scale, and transform. When swapping assets, crossfade only within an occluded or atmospherically dense interval and keep both states loaded until the transition completes.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
