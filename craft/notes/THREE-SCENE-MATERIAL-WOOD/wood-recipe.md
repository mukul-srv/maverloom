---
tags: [craft, three-scene-material-wood]
summary: "building the patched material, the field, rings, detail layers and finishes"
---
Up: [[craft/THREE-SCENE-MATERIAL-WOOD]]

## Wood recipe

1. **Patch, do not replace.** Build `MeshPhysicalMaterial({color:0xffffff, roughness:max(0.43,r), ior:1.43, specularIntensity:0.72})` and edit it in `onBeforeCompile`: `#include <map_fragment>` multiplies `diffuseColor` by the wood colour, `#include <roughnessmap_fragment>` sets `roughnessFactor=clamp(roughness*W.rough,0.35,1)`, `#include <normal_fragment_maps>` replaces the normal with a screen-space bump of the wood height `W.h`. Lighting, shadows, IBL and tone-mapping stay stock. The vertex stage only passes object-space position `vOP` and the object normal.
2. **Bake one field.** A 1024² `RepeatWrapping`, `LinearMipmapLinear`, `NoColorSpace` render target of periodic gradient noise (period 64, three octaves: `.r` base, `.g` fbm 0.60/0.27/0.13, `.b` a shifted copy). Reading it as `texture(p/64)` costs one tap. All timber shares it; per-board difference is a seed offset, not a texture.
3. **Grain axis.** `uAxis` 0/1/2 picks the log axis; `along` is that coordinate and `cross2` the other two. `endgrain = pow(|n·axis|, 6)` flips pores from streaks to open cells and dulls the colour on cut faces.
4. **Rings.** Drift the pith with two slow fields, `radius=|(cross2+(-drift, offAxis+0.48))*(1,0.56)|`, `growth=radius*ringFreq` plus fbm wobble (`±1.25` rings), `ring=floor(growth)`, `phase=fract`. Each ring draws its own width from `annual` noise: `lateWidth=0.065+annual*0.21`. Latewood is a steep `smoothstep(0.94-w, 0.97-w, phase)` cut off by `1-smoothstep(0.965,1,phase)`. Small `offAxis` gives cathedral arcs; large `offAxis` gives straight quarter-sawn lines.
5. **Detail layers**, each faded by its own footprint (`fwidth` of growth, `length(dFdx,dFdy)` of the pore, fibre and ray coordinates):

| layer | coordinates | strength |
| --- | --- | --- |
| pores (vessels) | `(fiberX*96, along*7.5)`, cells at end grain `cross2*88`, `smoothstep(0.59,0.75)` | tone +0.25, rough +0.19, height -0.42 |
| fibres | `(fiberX*230, along*2.4)` | tone -0.16, height +0.09, x0.25 at end grain |
| rays | `(across*13, along*115)`, `smoothstep(0.64,0.78)` | tone +0.26 towards pale, rough -0.075 |
| checks | curl.b `smoothstep(0.70,0.82)` x uChecks | tone toward `dark*0.68`, height -0.20 |
| knots | hash cell 1.85 x 4.6, 29% occupied, influence dies at the cell edge | tone +0.44 core, deflects fibres |
| tool marks | `(along*17, across*0.4)` | height +0.045 x uTool |

6. **Tone**: `tone=0.075+late*0.40+early*0.070+pores*0.25-fibres*0.16+(broad.g-0.5)*0.23+knotCore*0.44`, colour `mix(pale,dark,clamp(tone,0.035,0.83))`, then `*(0.93+annual*0.095+…)`. Roughness `0.91+late*0.13+pores*0.19+(broad.b-0.5)*0.20-rays*0.075+endgrain*0.14`.
7. **Bump, not normal map.** `bumpNormal` uses the derivative-based Mikkelsen bump and clamps the gradient to `0.38*|det|`, so a steep step never flips the normal. `uBump=bump*0.020`.
8. **Finishes are parameters, not textures.** Raw: `clearcoat 0`. Oil: `pow(rgb,1.16)` and `rough*0.88`, `clearcoat 0.10 / 0.55`. Wax: `clearcoat 0.22 / 0.38`. Urushi: luminance curve `pow(l,0.5)`, end grain darkened `*(1-eg*0.55)`, warm tint, worn arrises rubbed back to the pale colour, `clearcoat 0.42 / 0.40`.
9. **Round the arris.** `chamferBox` on every board, radius `min(w,h,d)*0.055` (at most 0.24 of any side), 3 to 5 segments, with normals set from the rounded corner. A sharp box edge has no highlight and reads as a cut-out.
10. **Give every board its own seed**, and keep it stable when species or finish changes (save and restore `woodMaterialSerial` around the build, seed `n*7.113`). Offset the geometry through the field (`woodBox(..., ox,oy,oz)`) so merged or shared materials still differ.

*Source: 3d-wood-material (MengTo/Skills)*
