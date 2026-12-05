---
tags: [craft, three-scene-weather]
summary: "changing how heavy the weather is"
---
Up: [[craft/THREE-SCENE-WEATHER]]

## Density is a draw range, not a new buffer

Allocate the worst case once — a full storm, a full blizzard — and thin it by drawing less:

```js
RAIN.geo.setDrawRange(0, Math.round(RAIN.n * density));
```

A storm then costs no more memory than drizzle; it just stops hiding most of the drops. Reallocating buffers when weather changes causes a hitch exactly when the viewer is watching.

*Source: threejs-weather (MengTo/Skills)*
