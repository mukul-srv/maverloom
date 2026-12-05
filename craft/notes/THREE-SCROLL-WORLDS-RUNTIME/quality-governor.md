---
tags: [craft, three-scroll-worlds-runtime]
summary: "tiers and when to downgrade"
---
Up: [[craft/THREE-SCROLL-WORLDS-RUNTIME]]

## Quality governor

Choose a tier from hardware and measured frame time, then allow conservative runtime downgrades.

```js
const tiers = {
  high:   { dpr: 1.75, shadows: 2048, particles: 1.0, reflections: true, post: "full" },
  medium: { dpr: 1.35, shadows: 1024, particles: 0.55, reflections: false, post: "lite" },
  low:    { dpr: 1.0,  shadows: 0,    particles: 0.2, reflections: false, post: "grade" }
};
```

Sample a rolling frame-time window after shader warm-up. Downgrade only after sustained misses, for example 120 frames above 22 ms. Do not oscillate tiers; require a reload or a long stable interval before upgrading.

Use the cheapest high-impact lever first: DPR, full-resolution post passes, reflections, shadow update frequency, transparent particles, then geometry LOD.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
