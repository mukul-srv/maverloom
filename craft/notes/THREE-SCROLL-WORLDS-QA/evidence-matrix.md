---
tags: [craft, three-scroll-worlds-qa]
summary: "one row per chapter and viewport"
---
Up: [[craft/THREE-SCROLL-WORLDS-QA]]

## Evidence matrix

Create one row per chapter and viewport:

| chapter | 1440×900 | 768×1024 | 390×844 | reverse seam | interaction | fallback | performance |
| --- | --- | --- | --- | --- | --- | --- | --- |
| threshold | screenshot | screenshot | screenshot | pass/fail | pass/fail | pass/fail | ms/calls/triangles |

Capture representative evidence from the live renderer, not a design mockup. Mark untested devices or paths as unknown.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
