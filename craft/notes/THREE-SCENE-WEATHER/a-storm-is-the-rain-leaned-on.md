---
tags: [craft, three-scene-weather]
summary: "turning rain into a storm"
---
Up: [[craft/THREE-SCENE-WEATHER]]

## A storm is the rain leaned on

Do not write a second particle system. Take the rain state and push every dial:

| | rain | storm |
|---|---|---|
| drops drawn | 60% of pool | 100% |
| fall speed | ×1.0 | ×1.42 |
| slant | 2.4 | scales with speed² |
| sun | 30% | 14% |
| fog far | ×0.52 | ×0.38 |

Slant should grow faster than speed — `slant = base * v * v` — because that is what sells wind rather than "rain, but quicker".

*Source: threejs-weather (MengTo/Skills)*
