---
tags: [craft, motion-transitions]
summary: "hover and other constantly repeated motion"
---
Up: [[craft/MOTION-TRANSITIONS]]

## High-frequency motion

```css
/* Good: high-frequency hover gets a minimal transition */
.row:hover {
  background-color: var(--surface-hover);
  transition: background-color 100ms ease-out;
}

/* Bad: every hover replays a full entrance */
.row:hover .row-icon {
  animation: bounceIn 500ms;
}
```

*Source: better-motion (jakubkrehel/skills)*
