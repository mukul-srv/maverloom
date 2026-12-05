---
tags: [craft, three-scroll-worlds-qa]
summary: "the ten scroll paths to exercise and what to look for"
---
Up: [[craft/THREE-SCROLL-WORLDS-QA]]

## Transition paths

Exercise every segment:

1. slow forward scroll;
2. slow reverse scroll;
3. fast trackpad or touch flick across two or more chapters;
4. scrollbar drag to a non-adjacent chapter;
5. click each chapter anchor in both directions;
6. reload at the middle of a segment;
7. browser history restoration;
8. resize and rotate while between endpoints;
9. leave the tab hidden for at least ten seconds, then return;
10. scroll away while a local interaction is active, then return.

Look for:

- chapter labels lagging behind because they read damped progress;
- objects popping or unloading too early on reverse scroll;
- camera acceleration spikes at curve joins;
- target flips or unwanted roll;
- light, fog, material, and animation state landing on different endpoints by direction;
- foreground stages stranded in the fixed host;
- shader compilation or texture upload stalls at first reveal;
- interactions remaining active after their object becomes unavailable.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
