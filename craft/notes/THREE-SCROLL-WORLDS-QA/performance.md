---
tags: [craft, three-scroll-worlds-qa]
summary: "what to record and how to find the bottleneck"
---
Up: [[craft/THREE-SCROLL-WORLDS-QA]]

## Performance

Measure after the initial shader warm-up and during the heaviest chapter transition.

Record:

- median and 95th-percentile frame time;
- CPU scripting vs GPU/render cost where the profiler exposes it;
- renderer draw calls, triangles, lines, points, textures, and programs;
- JS heap trend across a full forward/reverse journey;
- GPU texture/render-target estimate;
- critical and total transfer;
- long tasks during load and chapter entry;
- shader compile and texture upload stalls;
- battery/thermal behavior on a real mobile device when possible.

Profile toggles in this order to identify the real bottleneck:

1. lower DPR;
2. disable post-processing;
3. disable shadows or freeze their updates;
4. disable transparent atmosphere and particles;
5. hide chapter-local groups;
6. swap LODs;
7. replace complex materials with neutral basic materials.

Interpretation:

- DPR win means fill-rate/post/shadow cost dominates.
- Basic-material win means shader/material cost dominates.
- Group visibility win means geometry/draw-call cost dominates.
- Particle/transparent win means overdraw dominates.
- No GPU toggle win with high scripting time means update, layout, raycast, or DOM work dominates.

Do not claim optimization from file size alone.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
