---
tags: [craft, hover-reveal]
summary: "radius, easing factors, mask stops"
---
Up: [[craft/HOVER-REVEAL]]

## Motion defaults

- Desktop spotlight radius: `260px`.
- Compact spotlight radius: `140px` to `220px`.
- Pointer easing: `0.1`.
- Radius easing: `0.14`.
- Mask stops:
  - `0%`: alpha `1`
  - `40%`: alpha `1`
  - `60%`: alpha `0.75`
  - `75%`: alpha `0.4`
  - `88%`: alpha `0.12`
  - `100%`: alpha `0`
- Initial state: base image only.
- Exit state: radius eases back to `0`.
- Cursor: keep the native cursor unless the design explicitly needs a custom one.

*Source: reveal-hover-effect (MengTo/Skills)*
