---
tags: [craft, three-scene-water-ocean-reference]
summary: "building the Kelvin wake texture"
---
Up: [[craft/THREE-SCENE-WATER-OCEAN-REFERENCE]]

## Wake field

The path is a polyline of up to 64 points. The bow sits at index 0, the ship centre at index 1, and a new trail point drops every 3 m travelled. `reset()` lays a straight 120 m trail so the first frame already has a wake. The field is centred 120 m behind the ship because almost all of the wake lies aft. Outside the 380 m square, the sampled wake is 0.

The wake adds Kelvin-height normal perturbation to N (0.9 gain in texel units), lightens the water body with the wash, dims the glitter under the wash (×0.4), and calms the detail normals under the slick (×0.4).

*Source: 3d-ultra-realistic-water (MengTo/Skills)*
