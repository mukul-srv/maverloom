---
tags: [craft, motion-gesture-rules]
summary: "anything that can be caught mid-flight; overlays and backgrounds tied to drag progress"
---
Up: [[craft/MOTION-GESTURE-RULES]]

## Interruptibility and linked values

### Interruptibility is non-negotiable

The user must be able to catch a sheet mid-close and drag it back. Springs allow this: when retargeted mid-flight they keep their current velocity, so the redirect is seamless. CSS `@keyframes` restart from zero and cannot be caught — this is why Sonner's early CSS enter animation made toasts jump when a second toast arrived. **Never use a keyframe animation on anything a gesture can touch.** CSS transitions and springs only. When you track the position yourself, read where the element is on screen right now (`getComputedStyle(el).transform`) on pointer down. Your state already holds the target, so starting from that makes it jump.

### Linked values

The dragged element is rarely alone — an overlay fades, the page behind scales. Derive these from drag progress, don't animate them separately:

```jsx
const y = useMotionValue(0);
const overlayOpacity = useTransform(y, [0, drawerHeight], [1, 0]);
```

One source of truth means the overlay is always exactly as faded as the drawer is dismissed — including mid-gesture, including when the user reverses. Two separate animations drift apart the moment a gesture is interrupted.

*Source: gestures (emilkowalski/skill)*
