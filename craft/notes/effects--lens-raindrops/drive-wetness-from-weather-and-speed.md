---
tags: [craft, lens-raindrops]
summary: "deciding how wet the glass is, how fast drops run, and what reduced motion gets"
---
Up: [[craft/effects/lens-raindrops]]

## Drive wetness from weather and speed

The game's driving lens used a half-resolution field, a speed ramp between 30 and 240 km/h, and separate wetting and drying rates. Its intro glass had a separate treatment. Adapt those thresholds to the game's actual cruising speed. A slow market drive may need visible drizzle even at idle.

```js
// dt is elapsed simulation time in seconds. Clamp long resume gaps in the host clock.
const speedMix = Math.min(1, Math.max(0, (Math.abs(kmh) - minKmh) / (fullKmh - minKmh)));
const target = exposed ? rainIntensity * (idleWetness + (1 - idleWetness) * speedMix) : 0;
const rate = target > wetness ? 1.2 : 0.35;
wetness += (target - wetness) * -Math.expm1(-rate * dt);
if (target === 0 && wetness < 0.002) wetness = 0;
phase += dt * (0.9 + 2.4 * wetness);
```

Choose `fullKmh > minKmh`; keep rain intensity and idle wetness in [0,1]. Use `wetness` for intensity and `Math.min(1, wetness * 5)` for amount as a starting point. Resume with the current phase when rain returns. At zero, bypass both passes and use the unmodified scene. On a wet menu or stationary window, drive the same inputs from rainfall and elapsed time. For reduced motion, hold the phase or fade out the pass according to the host's preference setting.

> In Maverloom: the source is a driving game. In a page, feed the speed input from camera or scroll velocity, or use the stationary-window path the text gives (rainfall and elapsed time). Stop both passes when the canvas is off-screen or the tab is hidden.

*Source: build-lens-raindrops (MengTo/Skills)*
