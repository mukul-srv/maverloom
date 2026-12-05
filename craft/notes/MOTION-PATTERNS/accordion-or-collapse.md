---
tags: [craft, motion-patterns]
summary: "disclosure height"
---
Up: [[craft/MOTION-PATTERNS]]

## Accordion or collapse

```css
.content {
  overflow: hidden;
  transition:
    height 200ms var(--ease-out),
    opacity 200ms var(--ease-out);
}
```

Keep it short — this is one of the few animations that costs layout on every frame, so a long duration is expensive as well as sluggish. Measure the content height in JS (or use a headless primitive that supplies it) rather than animating to `auto`.

*Source: animate (emilkowalski/skill)*
