---
tags: [craft, motion-patterns]
summary: "a list or grid seen occasionally"
---
Up: [[craft/MOTION-PATTERNS]]

## Stagger a group entrance

For a list or grid the user sees occasionally — not for a list they scroll past all day. For group entrances, follow MOTION-CHOREOGRAPH.md (one entrance per container, non-uniform delays).

```css
.item {
  opacity: 0;
  transform: translateY(8px);
  animation: fadeIn 300ms var(--ease-out) forwards;
}

.item:nth-child(2) { animation-delay: 50ms; }
.item:nth-child(3) { animation-delay: 90ms; }
.item:nth-child(4) { animation-delay: 120ms; }

@keyframes fadeIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

Stagger is decorative — it must never block interaction while it plays.

> In Maverloom: do not put `opacity: 0` in the base rule. Keep the hidden state in the `from` keyframe with `animation-fill-mode: both` (see MOTION-ENTER-EXIT.md), or set it by script inside `prefers-reduced-motion: no-preference`.

*Source: animate (emilkowalski/skill)*
