---
tags: [craft, motion-offscreen]
summary: "mistakes to avoid"
---
Up: [[craft/MOTION-OFFSCREEN]]

## Avoid

- Removing all animations to make the profile pass.
- Pausing visible hero motion because an ancestor selector is too broad.
- Assuming `animation-play-state` covers pseudo-elements or JavaScript RAF loops.
- Trusting a single top-of-page measurement on long pages.
- Treating unavailable heap counters as proof there is no memory leak.
- Running unbounded stress loops in the Browser; use bounded cycles and record crashes without overstating causality.
- Using screenshots alone as performance proof.

*Source: optimize-web-animations (MengTo/Skills)*
