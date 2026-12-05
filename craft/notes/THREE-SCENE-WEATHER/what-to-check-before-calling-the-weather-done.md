---
tags: [craft, three-scene-weather]
summary: "final checks"
---
Up: [[craft/THREE-SCENE-WEATHER]]

## What to check before calling the weather done

- Watch a single drop from spawn to ground. If you cannot find one, your volume is outside the frustum.
- Leave it in snow for two minutes. The ground should be visibly whiter at the end, and you should have seen at least one blizzard arrive and pass.
- Enter snow from clear five times. It must start calm every time.
- Stand in a storm for a minute. Strikes should come from different sides, and thunder should never land on the flash.
- Profile with the storm running. Particles are cheap; the relight you forgot to gate is not.

*Source: threejs-weather (MengTo/Skills)*
