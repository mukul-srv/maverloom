---
tags: [craft, three-scroll-worlds-architecture]
summary: "the single configuration and progress object"
---
Up: [[craft/THREE-SCROLL-WORLDS-ARCHITECTURE]]

## Runtime contract

Keep one authoritative configuration:

```js
const worldSpec = {
  units: "meters",
  initialChapter: "threshold",
  quality: {
    mobile: { dpr: 1.35, shadows: 1024, particles: 0.45, post: "lite" },
    desktop: { dpr: 1.75, shadows: 2048, particles: 1, post: "full" }
  },
  chapters,
  groups: {
    critical: ["shell", "threshold"],
    approach: ["path", "garden"],
    deep: ["archive", "reactor"]
  }
};
```

Drive all subsystems from the same fractional progress object:

```js
{
  exact: 2.35,
  smooth: 2.28,
  index: 2,
  next: 3,
  localExact: 0.35,
  localSmooth: 0.28,
  direction: 1
}
```

Do not let the camera, DOM, foreground host, navigation, particles, and interactions compute their own chapter rules independently.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
