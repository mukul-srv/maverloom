---
tags: [craft, motion-remove]
summary: "orphaned code to delete afterwards"
---
Up: [[craft/MOTION-REMOVE]]

## Cleanup

After the removals, delete what they orphaned:

- `@keyframes` and animation utilities no longer referenced anywhere
- `motion.div` → `div` (and the other `motion.*` elements) where no motion props remain
- Empty `AnimatePresence` wrappers and unused variants objects
- Motion imports in files that no longer animate
- Animation entries in the Tailwind config or token files with zero references

If the motion library is no longer imported anywhere, say so and propose removing the dependency (Hard Rule 3).

*Source: remove-animations (emilkowalski/skill)*
