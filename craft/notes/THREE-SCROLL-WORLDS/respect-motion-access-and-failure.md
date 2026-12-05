---
tags: [craft, three-scroll-worlds]
summary: "reduced motion, fallback, contrast"
---
Up: [[craft/THREE-SCROLL-WORLDS]]

## Respect motion, access, and failure

- Preserve native reversible scroll; do not trap the wheel or force a custom scrollbar.
- For reduced motion, snap camera/state to the nearest composed chapter, stop ambient loops and stagger/blur, and retain the complete ordered DOM story.
- Keep a real heading hierarchy, landmarks, links, form controls, visible focus, and reachable footer.
- Provide a composed poster or chapter stills when WebGL is unavailable.
- Maintain contrast when the world changes behind copy; use authored scrims or local contrast management, not an opaque blanket over the whole scene.

> In Maverloom: the poster or still and the full HTML content are in the markup and visible by default; the script adds the canvas and hides the poster only after the first rendered frame. No stylesheet hides content.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
