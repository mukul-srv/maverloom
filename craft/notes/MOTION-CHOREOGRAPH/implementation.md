---
tags: [craft, motion-choreograph]
summary: "choosing CSS, declarative Motion or imperative Motion for the sequence"
---
Up: [[craft/MOTION-CHOREOGRAPH]]

## Implementation

Pick the lightest tool that can express the relationships. Recipes for each are in MOTION-CHOREOGRAPH-RECIPES.md.

- **CSS** works well for one-shot entrances. Use a per-item `--delay` with shrinking gaps, a `from` keyframe and `animation-fill-mode: backwards`. Delayed items won't flash and the transform clears at the end.
- **Motion, declarative:** variants with `delayChildren: stagger(...)` on the parent. `stagger` takes `from` and `ease`, which give you non-uniform delays for free. Use this for groups that enter and exit with React state.
- **Motion, imperative (`useAnimate`):** use it only when several elements coordinate across several events (hover, click, idle timer) and you need to await completion. It's more powerful and much harder to maintain, so don't use it for a simple stagger.

> In Maverloom: GSAP timelines are the default tool for sequences at Motion 2 and 3 (GSAP-TIMELINE.md).

*Source: choreograph (emilkowalski/skill)*
