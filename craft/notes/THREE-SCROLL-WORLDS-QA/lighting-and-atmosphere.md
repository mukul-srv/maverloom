---
tags: [craft, three-scroll-worlds-qa]
summary: "toggling systems one at a time"
---
Up: [[craft/THREE-SCROLL-WORLDS-QA]]

## Lighting and atmosphere

Toggle these systems one at a time:

- environment/fill;
- direct key;
- practical lights;
- shadow maps;
- fog/haze;
- bloom and post-processing;
- particles/weather;
- final color grade and grain.

Each must have a named job. Delete an effect that changes the frame but does not improve depth, focus, material readability, or story.

Check:

- shadow acne, peter-panning, crawling, clipped casters, and oversized frustums;
- practical lamps whose glow does not match the fixture or nearby surfaces;
- fog that turns distant dark objects into a pale wall because their material/fog relationship is wrong;
- particles that become a flat screen overlay with no depth scale or occlusion;
- bloom that raises the entire frame instead of isolating emissive highlights;
- grade or vignette that sacrifices readable detail for mood;
- temporal shimmer from post passes during scroll and resize.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
