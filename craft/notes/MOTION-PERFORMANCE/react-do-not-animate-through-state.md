---
tags: [craft, motion-performance]
summary: "per-frame re-rendering"
---
Up: [[craft/MOTION-PERFORMANCE]]

## React: do not animate through state

Animation libraries animate outside React's render cycle, so they're fine. The trap is a hand-rolled animation that calls `setState` every frame: the component re-renders every 16.7ms and the render alone blows the budget.

```jsx
// Drops frames: one re-render per frame
setY(nextY);

// Smooth: no re-render
ref.current.style.transform = `translateY(${nextY}px)`;
// or with a motion value: y.set(nextY)
```

Look for state updates inside `requestAnimationFrame`, `pointermove`, `scroll`, or drag handlers.

*Source: animation-performance (emilkowalski/skill)*
