---
tags: [craft, three-scroll-worlds-ledgers]
summary: "the written budget and the order of quality cuts"
---
Up: [[craft/THREE-SCROLL-WORLDS-LEDGERS]]

## Performance budget

Write the budget before optimization:

```yaml
minimum_device: iPhone 12 class / integrated laptop GPU
target_fps: 60
fallback_fps: 40
critical_transfer_mobile_mb: 4.5
total_transfer_mobile_mb: 24
dpr_mobile: 1.35
dpr_desktop: 1.75
visible_triangles_mobile: 240000
visible_triangles_desktop: 850000
draw_calls_mobile: 75
draw_calls_desktop: 135
shadowed_lights_mobile: 1
shadowed_lights_desktop: 2
```

Name the first quality cuts in order:

1. lower DPR;
2. disable optional depth of field, reflections, and dense particles;
3. reduce shadow resolution or update frequency;
4. select lower LODs and texture variants;
5. simplify transparent layers;
6. reduce non-focal geometry.

Keep authored landmarks, camera endpoints, copy, and interaction meaning intact.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
