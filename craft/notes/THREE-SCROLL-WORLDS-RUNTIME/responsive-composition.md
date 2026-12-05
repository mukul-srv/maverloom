---
tags: [craft, three-scroll-worlds-runtime]
summary: "mobile as a second composition"
---
Up: [[craft/THREE-SCROLL-WORLDS-RUNTIME]]

## Responsive composition

Treat mobile as a second composition of the same world, not a cropped desktop render.

- Resolve mobile camera endpoints and safe copy zones.
- Reduce foreground density, not landmark identity.
- Prefer a simpler post stack and lower DPR before removing the world.
- Keep small interactive objects reachable through DOM controls even if their 3D proxy is too small.
- Use `100dvh` where supported for fixed DOM, while keeping scroll-anchor math based on measured elements.
- Ignore height-only touch-browser resizes; rebuild on width/orientation change.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
