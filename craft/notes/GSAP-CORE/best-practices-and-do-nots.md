---
tags: [craft, gsap-core]
summary: "review list for tweens"
---
Up: [[craft/GSAP-CORE]]

## Best practices and do-nots

### Official GSAP best practices

- Yes: Use **property names in camelCase** in vars (e.g. `backgroundColor`, `rotationX`).
- Yes: Prefer **transform aliases** (`x`, `y`, `scale`, `rotation`, `xPercent`, `yPercent`, etc.) over animating the raw `transform` string; use **autoAlpha** instead of `opacity` for fade in/out when elements should be hidden and non-interactive at 0.
- Yes: Use documented built-in eases; use CustomEase only when a custom curve is needed.
- Yes: Store the tween/timeline return value when controlling playback (pause, play, reverse, kill).
- Yes: Prefer timelines instead of chaining animations using `delay`.
- Yes: Use **gsap.matchMedia()** for responsive breakpoints and **prefers-reduced-motion** so animations can be reduced or disabled for accessibility.

### Do Not

- No: Animate layout-heavy properties (e.g. `width`, `height`, `top`, `left`) when transform aliases (`x`, `y`, `scale`, `rotation`) can achieve the same effect; prefer transforms for better performance.
- No: Use both **svgOrigin** and **transformOrigin** on the same SVG element; only one applies.
- No: Rely on the default **immediateRender: true** when stacking multiple **from()** or **fromTo()** tweens on the same property of the same target; set **immediateRender: false** on the later tweens so they animate correctly.
- No: Use invalid or non-existent ease names; stick to documented eases.
- No: Forget that **gsap.from()** uses the element’s current state as the end state; the initial values in the tween will be applied immediately unless `immediateRender: false` is in the `vars`.

*Source: gsap-core (greensock/gsap-skills)*
