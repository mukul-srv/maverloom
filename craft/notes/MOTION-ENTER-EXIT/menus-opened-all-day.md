---
tags: [craft, motion-enter-exit]
summary: "context and command menus"
---
Up: [[craft/MOTION-ENTER-EXIT]]

## Menus opened all day

A context menu or a command menu opens at once and animates only as it closes. With Base UI, style the ending state and leave the starting state alone:

```css
.popup {
  transition: opacity 150ms ease-out, scale 150ms ease-out;
}

.popup[data-ending-style] {
  opacity: 0;
  scale: 0.99;
}
```

*Source: better-motion (jakubkrehel/skills)*
