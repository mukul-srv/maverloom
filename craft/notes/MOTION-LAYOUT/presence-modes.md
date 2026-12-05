---
tags: [craft, motion-layout]
summary: "cross-fading children in the same place"
---
Up: [[craft/MOTION-LAYOUT]]

## Presence modes

In `sync` both children take up space while they overlap, which is why two children in the same place need `popLayout`.

A cross-fade between steps of one dialog uses `popLayout`, opacity and a small scale:

```tsx
<AnimatePresence initial={false} mode="popLayout">
  <motion.div
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.98 }}
    initial={{ opacity: 0, scale: 0.98 }}
    key={step}
  >
    <StepContent step={step} />
  </motion.div>
</AnimatePresence>
```

`popLayout` positions the exiting child absolutely, so the parent needs a `position` other than `static`. A custom component used as the direct child has to pass its `ref` to the DOM node.

*Source: better-motion (jakubkrehel/skills)*
