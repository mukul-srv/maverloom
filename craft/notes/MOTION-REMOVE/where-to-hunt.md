---
tags: [craft, motion-remove]
summary: "classes of motion that rarely survive, and grep terms"
---
Up: [[craft/MOTION-REMOVE]]

## Where to hunt

Sweep for these — each is a known class of motion that rarely survives the gate:

**Keyboard and high-frequency**
- Command palette, menu, or dialog opened by a shortcut with an enter/exit animation
- Tab switches, segmented controls, and sidebar navigation that slide or crossfade
- Route or page transitions inside the app (not on marketing pages)
- Hover transforms on rows and list items users sweep the cursor across

**Decoration**
- Fade-in-on-scroll on every section (`whileInView`, IntersectionObserver reveal classes, AOS, `animate-fade-in` utilities)
- Hover `scale` or lift on cards that aren't the primary action
- Infinite loops: pulsing badges, gradient orbs, glowing borders, spinning icons that aren't loading indicators
- Staggered entrances on lists the user loads many times a day

**Functional data**
- Charts that redraw from zero on every mount or refresh
- Numbers that count up on page load rather than on a change
- Table rows that animate in when data loads

**Over-engineering**
- Spinners on operations that resolve in under 300ms — the flash reads as a glitch
- Skeleton shimmer on content that loads in under 300ms
- `transition: all` — delete it and list only the properties that actually need to transition, or none

Useful sweeps: grep for `transition`, `animation`, `@keyframes`, `motion.`, `animate={`, `whileInView`, `whileHover`, `AnimatePresence`, `layout`, `stagger`, `infinite`, `animate-`, `IntersectionObserver`, `transition: all`.

*Source: remove-animations (emilkowalski/skill)*
