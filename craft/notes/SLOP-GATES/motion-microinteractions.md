---
tags: [craft, slop-gates]
summary: "gates 27 to 34: specific properties, transform and opacity, focus ring, reduced motion"
---
Up: [[craft/SLOP-GATES]]

## Motion & microinteractions

27. **Not static.** GSAP + ScrollTrigger (`assets/gsap-starter.js`) is wired for scroll-reveal, staggered entrances, and hover/press feedback — a finished page with zero motion is a skipped step, not a minimalist choice. Check for it explicitly. (App-shell screens get the App-shell motion track instead of a scroll timeline — see `references/animation-guidelines.md`.)
28. **No `transition: all`.** Name the specific properties that transition. `transition: all` animates layout and paint properties you didn't intend and is a reliable tell.
29. **Animate only `transform` and `opacity`.** Never animate `width`, `height`, `top`, `left`, `margin`, or `padding` (they trigger layout on every frame). Motion that needs to move something uses `transform`.
30. **No uniform hover-scale, no stacked hover effects, no bouncy easing on UI state.** No `hover:scale-105` applied across unrelated elements; no single element carrying translate + scale + shadow + color at once; no overshoot/bounce easing (`cubic-bezier(0.34, 1.56, …)`) on buttons/modals/tooltips — reserve overshoot for genuinely physical interactions. Use the named easings, not the browser default `ease`.
31. **Focus ring appears instantly and is visible.** Every interactive element has `:focus-visible` with a ring at ≥3:1 contrast, and the ring **never** fades/transitions into existence — keyboard users need it immediately.
32. **Every motion has a `prefers-reduced-motion: reduce` fallback.** Spatial motion collapses to a ≤150ms opacity crossfade, not nothing-and-not-full-motion. `gsap-starter.js` handles this via `matchMedia`; bespoke timelines branch the same way.
33. **Motion carries information, and there's not too much of it.** Prefer silent success over a celebratory toast for an effect the user can already see; prefer optimistic update + Undo over a confirmation dialog; hover-tooltips delay ~800ms, focus-tooltips 0ms. If removing an animation wouldn't lose the user any information, remove it — most pages have too much motion, not too little.
34. **Motion passes the executable audit.** Run `python3 scripts/audit_motion.py <paths>` and review the findings. No `transition: all`, `ease-in` on UI, `scale(0)`, layout-property animation, ungated hover motion, or missing reduced-motion handling. UI motion over 300ms has a reason: modal, drawer, marketing story, or deliberate confirmation.

> In Maverloom: "not static" follows the project's motion dial: M0 is hover and focus only and is a valid choice. Motion uses GSAP 3.13+, Lenis and three.js vendored locally; with reduced motion, no JavaScript or a failed script the page is complete. `gsap-starter.js` and `audit_motion.py` are the upstream skill's starter and scanner, not carried here: gate 34's list is the check to make by reading the code.

*Source: tastemaker (codeswithroh/tastemaker)*
