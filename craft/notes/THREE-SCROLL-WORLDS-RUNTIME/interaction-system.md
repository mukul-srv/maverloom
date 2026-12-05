---
tags: [craft, three-scroll-worlds-runtime]
summary: "proxy raycasting and the interaction state machine"
---
Up: [[craft/THREE-SCROLL-WORLDS-RUNTIME]]

## Interaction system

Raycast against proxy layers:

```js
raycaster.layers.set(INTERACTIVE_LAYER);
camera.layers.enable(INTERACTIVE_LAYER);

const hits = raycaster.intersectObjects(activeProxies, false);
const hit = hits.find(h => interactionAvailable(h.object.userData.id, exactProgress));
```

Build a finite state machine per interaction:

```text
unavailable → idle ↔ hover/focus → active → idle
                         ↘ chapter-exit → unavailable
```

Synchronize pointer and DOM focus through the same state setter. Do not create separate hover and keyboard visual code paths.

```js
function setInteractionState(id, next, source) {
  const item = registry.get(id);
  item.state = next;
  item.apply3D(next);
  item.dom?.toggleAttribute("data-active", next === "active");
  item.dom?.setAttribute("aria-expanded", String(next === "active"));
}
```

Throttle pointer raycasts to one per animation frame and skip them when the pointer is unchanged, the tab is hidden, reduced motion disables the effect, or no interactions are available.

When an active detail panel should stop macro motion, do not block scrolling. Close or gracefully retire the panel when exact progress leaves its range.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
