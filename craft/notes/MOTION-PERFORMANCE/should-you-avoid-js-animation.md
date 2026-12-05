---
tags: [craft, motion-performance]
summary: "placing main-thread animation"
---
Up: [[craft/MOTION-PERFORMANCE]]

## Should you avoid JS animation

No. Main-thread animation only suffers when the page is busy during it, which is rare, and now you know how to spot it.

Framer Motion gives you things CSS can't: real springs, shared layout animations, exit animations for unmounted components, momentum gestures. The question is whether you need those, not whether JS animation is allowed.

**The working split:** CSS for simple motion and anything that plays while the page is busy; Framer Motion for complex, interruptible, gesture-driven motion.

*Source: animation-performance (emilkowalski/skill)*
