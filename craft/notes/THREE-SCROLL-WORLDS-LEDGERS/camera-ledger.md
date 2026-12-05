---
tags: [craft, three-scroll-worlds-ledgers]
summary: "endpoints and per-segment inspection"
---
Up: [[craft/THREE-SCROLL-WORLDS-LEDGERS]]

## Camera ledger

Record endpoints before curves:

| chapter | position | target | FOV | roll | near/far | mobile override | failure risk |
| --- | --- | --- | ---: | ---: | --- | --- | --- |
| threshold | `[0,3.8,13.5]` | `[0,2.4,-8]` | 38 | 0° | `.1 / 180` | pull back 22% | roof crop |
| archive | `[-4,2.5,-2]` | `[1,3,-14]` | 44 | -0.4° | `.1 / 180` | target +1.2y | wall collision |

For every segment inspect:

- start and end composition;
- target interpolation and unintended roll;
- clearance from architecture and terrain;
- near-plane clipping on close foregrounds;
- velocity and acceleration near the seam;
- tall-screen crop and wide-screen empty space;
- whether DOM copy overlaps the landmark;
- whether scroll reversal remains readable.

Use a debug route that draws the path, target curve, frustums, chapter labels, and collision warnings.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
