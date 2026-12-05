---
tags: [craft, motion-craft]
summary: "choosing CSS, WAAPI or a library"
---
Up: [[craft/MOTION-CRAFT]]

## Pick the tool

Walk down; stop at the first that fits.

| Need | Tool |
| --- | --- |
| Hover, press, color, a state toggle you control with a class or attribute | **CSS transition** |
| Entry animation on mount, no JS state | **CSS `@starting-style`** |
| Predetermined motion that must stay smooth while the page is busy loading | **CSS animation** (`transform`/`opacity` run on the compositor) |
| Programmatic control with CSS performance, no library | **WAAPI** (`element.animate()`) |
| Springs, layout animations, exit animations, gesture-driven values | **Motion** (`motion.dev`) |

CSS animations beat JS under load — on `transform`/`opacity` they run on the compositor, while `requestAnimationFrame`-based animation drops frames while the browser loads, scripts, or paints. Use CSS for predetermined motion, JS for dynamic and interruptible motion.

If the task needs a *component* rather than an animation — a toast, a drawer, a command menu, a dropdown — stop and use an existing one. Hand-rolling those is how you end up with a `<div>` dropdown and no focus management.

> In Maverloom: the scripted tool is GSAP 3.13+ (vendored); read "Motion" here as "the project's motion library", and keep the Motion-specific lines for React projects that already use it.

*Source: animate (emilkowalski/skill)*
