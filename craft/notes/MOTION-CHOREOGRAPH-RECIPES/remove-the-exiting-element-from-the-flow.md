---
tags: [craft, motion-choreograph-recipes]
summary: "siblings should close the gap while an item fades out"
---
Up: [[craft/MOTION-CHOREOGRAPH-RECIPES]]

## Remove the exiting element from the flow

Siblings close the gap *while* the removed item fades, not after.

```tsx
<ul>
  <AnimatePresence mode="popLayout" initial={false}>
    {chips.map((chip) => (
      <motion.li
        key={chip.id}
        layout
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
      >
        {chip.label}
      </motion.li>
    ))}
  </AnimatePresence>
</ul>
```

Without a library: before running the exit, read the element's offset, set `position: absolute` with that `top`/`left` on it (the parent needs `position: relative`), then animate it out. Animate the siblings with FLIP or let them reflow.

*Source: choreograph (emilkowalski/skill)*
