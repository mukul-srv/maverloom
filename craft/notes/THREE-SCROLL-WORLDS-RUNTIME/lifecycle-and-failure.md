---
tags: [craft, three-scroll-worlds-runtime]
summary: "pause, context loss, disposal"
---
Up: [[craft/THREE-SCROLL-WORLDS-RUNTIME]]

## Lifecycle and failure

Pause and resume cleanly:

```js
document.addEventListener("visibilitychange", () => {
  running = !document.hidden;
  if (running) lastTime = performance.now();
});
```

Handle WebGL context loss:

```js
canvas.addEventListener("webglcontextlost", (event) => {
  event.preventDefault();
  running = false;
  showFallback("The 3D world paused. Restore or continue with the story below.");
});
```

If restoration is supported, rebuild GPU resources from retained asset sources and reapply exact scroll state. Do not reload the page without user intent.

Dispose once:

- cancel RAF and timers;
- disconnect `ResizeObserver`, `IntersectionObserver`, and media-query listeners;
- remove scroll, pointer, keyboard, history, and visibility listeners;
- stop audio and animation mixers;
- dispose geometries, unique materials, textures, skeleton helpers, render targets, PMREM targets, controls, and renderer;
- revoke object URLs;
- clear DOM classes and fixed foreground ownership.

Track ownership so shared resources are not disposed twice.

> In Maverloom: the poster or still and the full HTML content are in the markup and visible by default; the script adds the canvas and hides the poster only after the first rendered frame. No stylesheet hides content.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
