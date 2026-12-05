---
tags: [craft, three-scroll-worlds-architecture]
summary: "prefetch window and culling strategies"
---
Up: [[craft/THREE-SCROLL-WORLDS-ARCHITECTURE]]

## Chapter streaming and culling

Use a prefetch window based on exact progress and scroll direction:

```js
const near = Math.round(state.exact);
ensureLoaded(near);
ensureLoaded(near + state.direction);
ensureLoaded(near + state.direction * 2);
```

Keep the previous chapter resident until the transition is complete and reverse scroll is safe. Do not unload the only asset needed to reproduce the state just above the current seam.

Use multiple strategies:

- frustum culling for ordinary meshes;
- chapter-group visibility for distant or impossible sets;
- LODs for persistent landmarks;
- instancing for repeated props;
- animation and particle suspension outside the relevance window;
- reduced shadow casting outside the focal chapter.

Turning a group invisible does not free its GPU memory. Use that distinction deliberately.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
