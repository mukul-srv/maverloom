---
tags: [craft, motion-enter-exit]
summary: "popups anchored to a trigger"
---
Up: [[craft/MOTION-ENTER-EXIT]]

## Origin from the trigger

The popup scales from the side its trigger sits on. Positioning libraries publish that side as a variable, so the origin follows when the popup flips:

```css
/* Base UI */
.popup {
  transform-origin: var(--transform-origin);
}

/* Radix */
.popover-content {
  transform-origin: var(--radix-popover-content-transform-origin);
}
```

Radix names the variable after the component, as in `--radix-dropdown-menu-content-transform-origin` and `--radix-tooltip-content-transform-origin`. Without a library, set it by hand, such as `transform-origin: top left` for a menu that opens below the left edge of its button.

*Source: better-motion (jakubkrehel/skills)*
