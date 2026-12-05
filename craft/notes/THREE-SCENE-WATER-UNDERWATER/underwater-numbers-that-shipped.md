---
tags: [craft, three-scene-water-underwater]
summary: "the constants for swell, march, phase, gain and the surface underside"
---
Up: [[craft/THREE-SCENE-WATER-UNDERWATER]]

## Underwater numbers that shipped

| layer | constants |
| --- | --- |
| Swell | 4 sines along (.86, .51), (−.42, .91), (.13, −.99), (−.97, −.24) at ×1, 1.23, 0.87, 1.41; drift 0.29, 0.24, 0.19, 0.15 rad/s; domain warp 0.62 |
| Across the sun | scale 1.3, so the main period is about 4.8 world units against a frame about 22 units wide at the school |
| Shaft focus | `smoothstep(−0.05, 1, swell)²`, faded by `exp(−0.012 · distance to the surface along the sun)` |
| Caustic web | the swell again at ×2.6 and 1.35× speed, `(1 − |s|)^5`; light = focus × (0.45 + 0.9·web) |
| March | 26 steps, `t = 4 + 50·f²`, weight `exp(−0.06t)·(0.08 + f)`, divided by the weight sum; a stable per-pixel jitter (interleaved gradient noise) instead of temporal noise |
| Sun blend | `total = mix(total, 0.16, μ^28)`, where μ = ray·sun |
| Phase | `0.7 + 1.1μ^5 + 0.9μ^40`; rays below the horizon × `mix(0.45, 1, smoothstep(−0.45, 0.35, ray.y))` |
| Gain | (0.16, 0.40, 0.47) × 3.6, linear HDR, tone-mapped once at the end |
| Buffer | 0.5 × the drawing buffer, HalfFloat, single-sampled (the march is soft, so MSAA buys nothing), upsampled with a 4-tap tent at ½ texel |
| Surface underside | plane at y = 12; network `(1 − |swell(1.15s, 1.6t)|)^8·0.75 + (1 − |swell(2.19s, 2.1t)|)^10·0.55`; fog `exp(−0.028d)`; detail faded by `1 − smoothstep(0.35, 1.6, 0.9·|fwidth(s)|)`; colour (0.098, 0.221, 0.26); sun ray bent by 0.018 × the ripple slope |
| Fish | sun key × `0.62 + 1.5 · shaftLight` |
| The rest of the frame | sun corona halved to (0.043, 0.095, 0.123)·μ^48; screen-space ray pass cut from 0.82 to 0.25 |

*Source: 3d-underwater-god-rays (MengTo/Skills)*
