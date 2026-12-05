---
tags: [craft, gsap-utils]
summary: "review list"
---
Up: [[craft/GSAP-UTILS]]

## Best practices and do-nots

### Best practices

- Yes: Omit the value argument to get a reusable function when the same range/config is used many times (e.g. scroll handler, tween callback): `let mapFn = gsap.utils.mapRange(0, 1, 0, 360); mapFn(progress)`.
- Yes: Use **snap** for grid-aligned or step-based values; use **toArray** when GSAP or your code needs a real array from a selector or NodeList.
- Yes: Use **gsap.utils.selector(scope)** in components so selectors are scoped to a container or ref.

### Do Not

- No: Assume **mapRange** / **normalize** handle units; they work on numbers. Use **getUnit** / **unitize** when units matter.
- No: Override or rely on undocumented behavior; stick to the documented API.

*Source: gsap-utils (greensock/gsap-skills)*
