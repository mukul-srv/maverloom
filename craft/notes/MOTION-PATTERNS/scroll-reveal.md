---
tags: [craft, motion-patterns]
summary: "marketing surfaces only"
---
Up: [[craft/MOTION-PATTERNS]]

## Scroll reveal

Marketing surfaces only. Don't do this to functional UI a user visits daily.

```css
.reveal {
  clip-path: inset(0 0 100% 0);
  transition: clip-path 600ms var(--ease-in-out);
}

.reveal[data-visible] {
  clip-path: inset(0 0 0 0);
}
```

Trigger with `IntersectionObserver`, or Motion's `useInView` with `{ once: true, margin: "-100px" }`. Fire it once — re-animating on every scroll-by is an interface fighting its reader.

> In Maverloom: the clipped start state is applied by script inside `prefers-reduced-motion: no-preference`, not by the stylesheet; without script the element is fully visible. Dial M1 or higher.

*Source: animate (emilkowalski/skill)*
