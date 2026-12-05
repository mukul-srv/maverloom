---
tags: [craft, html-motion-reel]
summary: "a 5 to 8 second scene that plays once and holds its last frame"
---
Up: [[craft/HTML-MOTION-REEL]]

## Timing and motion of a single scene

- The first frame (0 to 0.3 s) is already a composed picture: a video cuts into it.
- Main beat by about 40 % of the length, a second beat by about 70 %, a composed poster by about 85 %, held with visible life to the end
  (never a frozen last 1.5 s, never a slideshow).
- Web Animations API from a script at load and/or CSS keyframes with delays and `fill: both`. No setInterval, no transitions, no events,
  no Math.random (seeded PRNG). rAF only for Three.js or a canvas, driven by `performance.now()`. Frames are identical every render.
- Easing with weight: entrances `cubic-bezier(.2,.8,.2,1)`, moves `cubic-bezier(.65,0,.35,1)`, springs `linear()` or overshoot beziers
  sparingly. One focal point at a time.
- UI rules: no left accent stripes on cards or list items, no browser focus rings, consistent radii, soft layered shadows, real labels.

> In Maverloom: this is the contract of the upstream author's editor for a rendered video scene; the timing shape (composed first frame, main beat by 40%, second by 70%, poster by 85%, alive to the end) and deterministic frames are what carries over. 'No browser focus rings' applies to a video frame only: pages always keep visible focus.

*Source: url-to-motion-design (MengTo/Skills)*
