---
tags: [craft, motion-transitions]
summary: "default states that animate on mount"
---
Up: [[craft/MOTION-TRANSITIONS]]

## Skip animation on page load

The icon recipe in MOTION-ENTER-EXIT.md shows `initial={false}` used correctly. It suits icon swaps, toggles, tabs and segmented controls, anything with a default state on page load.

Setting it around a first-time entrance skips that entrance entirely. Check the component on a full page refresh before adding it.

```tsx
// Bad: initial={false} skips the staggered page enter
<AnimatePresence initial={false}>
  <motion.div initial="hidden" animate="visible" variants={...}>
    ...
  </motion.div>
</AnimatePresence>
```

*Source: better-motion (jakubkrehel/skills)*
