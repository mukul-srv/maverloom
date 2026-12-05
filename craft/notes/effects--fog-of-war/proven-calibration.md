---
tags: [craft, fog-of-war]
summary: "the baseline numbers and the relationships to keep"
---
Up: [[craft/effects/fog-of-war]]

## Proven calibration

The current Vesperfall calibration is:

| Parameter | Value | Purpose |
| --- | ---: | --- |
| Player vision radius | 14 | Outer reveal range |
| Enemy vision radius | 18 | Lets enemies acquire beyond player reveal |
| Player eye height | 1.18 | Sight origin above ground |
| Obstacle padding | 0.08 | Stabilizes edge contacts |
| Clear radius | 11.25 | Fully readable inner play area |
| Edge softness | 1.35 | Soft radial and wall boundary |
| Angular softness | 1.8 | Removes visible spokes |
| Obstacle darkness | 0.32 | Keeps wall fog subtle |
| Maximum opacity | 0.38 | Restrains outer darkness |
| Desktop rays | 192 | Higher-detail angular lookup |
| Mobile rays | 128 | Mobile budget |
| Allowed ray clamp | 32–256 | Prevents pathological settings |
| Update interval | 0.08 s | Caps stationary refresh cost |
| Movement threshold | 0.08 units | Refreshes promptly after movement |
| Fog color | `0x07101a` | Dark blue-black overlay |

These values are a proven baseline, not universal constants. Preserve their relationships:

- desktop rays exceed mobile rays;
- player clear radius is below player vision radius;
- enemy vision may exceed player vision but still respects walls;
- obstacle fog remains much lighter than maximum radial fog;
- maximum opacity stays readable rather than approaching black.

At the proven values, full wall occlusion contributes about `0.38 * 0.32 = 0.1216` alpha while the outer range reaches `0.38`.

*Source: implement-fog-of-war (MengTo/Skills)*
