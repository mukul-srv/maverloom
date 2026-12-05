---
tags: [craft, motion-patterns]
summary: "two states visibly overlapping"
---
Up: [[craft/MOTION-PATTERNS]]

## Masking a crossfade that will not settle

When two states overlap visibly during a transition and no amount of easing or duration tuning fixes it, blur the seam:

```css
.content {
  transition:
    filter 200ms ease,
    opacity 200ms ease;
}

.content.transitioning {
  filter: blur(2px);
  opacity: 0.7;
}
```

Without blur the eye reads two distinct objects swapping. Blur blends them into one perceived transformation. Keep it under 20px — heavy blur is expensive, especially in Safari.

*Source: animate (emilkowalski/skill)*
