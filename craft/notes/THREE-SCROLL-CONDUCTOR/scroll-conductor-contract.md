---
tags: [craft, three-scroll-conductor]
summary: "measuring anchors, damping, clamping dt, when exact state must update"
---
Up: [[craft/THREE-SCROLL-CONDUCTOR]]

## Scroll conductor contract

Use native scroll position as the exact state. Use the conductor below or implement the same contract.

Measure after layout stabilizes:

```js
await document.fonts?.ready;
await Promise.all(criticalImages.map(waitForImage));
conductor.measure();
```

Observe later layout changes with `ResizeObserver`. Re-measure after content insertion, font swap, orientation change, or a width-changing resize. Ignore touch-browser URL-bar height noise when width and orientation are unchanged.

Use exponential damping independent of frame rate:

```js
function damp(current, target, lambda, dt) {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));
}
```

Clamp `dt` after a pause:

```js
dt = Math.min(clock.getDelta(), 1 / 30);
```

The exact state must update immediately on `scroll`, `pageshow`, `hashchange`, history restoration, and programmatic anchor navigation. The damped state may catch up visually.

> In Maverloom: Lenis moves the real scroll position, so the same read works under it; native scroll stays the source of truth.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
