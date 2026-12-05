---
tags: [craft, three-scroll-worlds-runtime]
summary: "symptom to cause table for scroll worlds"
---
Up: [[craft/THREE-SCROLL-WORLDS-RUNTIME]]

## Worked example: Failure signatures

| Symptom | Likely cause |
| --- | --- |
| Chapter label changes late | UI is reading damped camera progress |
| Reverse scroll lands differently | wheel delta or one-way triggers are the source of truth |
| Flash at section boundary | renderer, scene, or poster is being swapped |
| Foreground looks like a card | cut-out is section-relative instead of fixed near-plane scenery |
| Tall mobile loses the gate | wide camera values are reused without aspect pullback |
| Camera feels floaty | endpoints were not composed before smoothing was added |
| World pauses between sections | scroll timeline is section-local instead of global |
| Page becomes inaccessible | canvas text replaced semantic DOM or scroll was hijacked |

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
