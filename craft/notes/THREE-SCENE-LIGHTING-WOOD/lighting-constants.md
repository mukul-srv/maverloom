---
tags: [craft, three-scene-lighting-wood]
summary: "camera, light direction, intensities, shaft and dust numbers"
---
Up: [[craft/THREE-SCENE-LIGHTING-WOOD]]

## Lighting constants

| Item | Value |
|---|---|
| Camera | 34 deg vertical, (0.60, 1.25, 2.55) looking at (0.05, 0.50, -0.30); wider FOV below aspect 1 |
| Light direction | (0.40, -0.75, 0.45) normalised, window centre (-0.60, 1.40, -1.0), opening 1.5 x 1.5 |
| Target | HalfFloat, MSAA 4, DPR cap 2 |
| Key / fill / rim / hemi | 2.0 / 0.60 / 0.72 / 0.19 (Kibori fill 0.76) |
| Shafts | 5 planes 0.44-0.52 wide, length 2.75, gain 0.13, foot fade 0.22 (Kibori 0.30), fbm 3 octaves |
| Wall rays | 10 planes, 0.20-0.90 wide, length 2.2, gain 0.08 |
| Dust | 1900 points, size `17 / depth` px clamped 3.4-46, `1 - smoothstep` bokeh, gated to within ~0.33 m of a beam axis |
| Field | 1024^2 RGBA8, 64 periodic cells (`n`, `f`, second `n`), mipmapped; 16 px for the "low" toggle |
| Last pass | unsharp 0.10, vignette `0.42 + 0.58 v`, ACES, sRGB, dither 0.003 |

*Source: 3d-wood-lighting-scorecard (MengTo/Skills)*
