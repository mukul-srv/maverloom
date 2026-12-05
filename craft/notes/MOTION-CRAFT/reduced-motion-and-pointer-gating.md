---
tags: [craft, motion-craft]
summary: "every time; ships with the animation"
---
Up: [[craft/MOTION-CRAFT]]

## Reduced motion and pointer gating

Ships with the animation, every time.

```css
@media (prefers-reduced-motion: reduce) {
  .element { animation-name: fade; } /* same timing, opacity only — drop transform-based motion */
}

@keyframes fade { from { opacity: 0; } }

@media (hover: hover) and (pointer: fine) {
  .element:hover { transform: scale(1.05); } /* touch fires false hovers on tap */
}
```

```jsx
const reduce = useReducedMotion();
const closedX = reduce ? 0 : '-100%';
```

Reduced motion means **fewer and gentler** animations, not zero — keep transitions that aid comprehension, remove movement and position changes.

> In Maverloom: any hidden-until-animated state is set by script inside `prefers-reduced-motion: no-preference`, never by a stylesheet, so the page is complete with reduced motion, no JavaScript or a failed script.

*Source: animate (emilkowalski/skill)*
