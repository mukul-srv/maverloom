---
tags: [craft, motion-patterns]
summary: "edge sheets"
---
Up: [[craft/MOTION-PATTERNS]]

## Drawer or sheet

```css
.drawer {
  transform: translateY(0);
  transition: transform 500ms var(--ease-drawer);
}

.drawer[data-closed] {
  transform: translateY(100%);
}
```

This is how Vaul hides a drawer before animating it in.

Add drag and it becomes a gesture problem — see **Drag to dismiss** below.

*Source: animate (emilkowalski/skill)*
