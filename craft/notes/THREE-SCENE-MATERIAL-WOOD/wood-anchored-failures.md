---
tags: [craft, three-scene-material-wood]
summary: "tiles show, wood looks plastic, grain ignores the form, detail shimmers"
---
Up: [[craft/THREE-SCENE-MATERIAL-WOOD]]

## Wood anchored failures

- **A repeated tile is visible at the second board.** A canvas tile with `repeat` prints identical rings on every board and shows its seam in a raking light. Sample object-space position, seed per material, offset geometry through the field.
- **Flat roughness looks like plastic.** Roughness must move with the grain: pores rougher (+0.19), latewood slightly rougher (+0.13), rays glossier (-0.075). A constant 0.3 gives a uniform bright sheen that never breaks along a ring.
- **Colour only, no relief.** Rings drawn only in albedo go flat when the light rakes. Feed the same `late`, `pores` and `fibres` into the height and bump it; and clamp the gradient or a hard ring edge turns the normal inside out.
- **Grain not following the form.** Take `along` from the member's real axis, not from UV. UV on a chamfered box stretches the pores at the rounded edge and turns a board into a stripe test. With object-space sampling the grain runs straight through corners and end faces switch pores to cells automatically.
- **Detail shimmers or crawls at distance and on grazing faces.** Every high-frequency layer must fade by its own screen footprint: `x *= 1 - smoothstep(a, b, fwidth-of-its-coordinate)`. Mip the field, and blend `late` and `early` toward their averages when `fwidth(growth)` passes `0.16..0.72`. Without this, rings moire into the wall of the board at 3 m.
- **Macro looks smeared, blobby, or a faint square lattice shows in the relief.** The 1024² field is being magnified past about 2,500 to 4,000 px per unit at `grain 1.0`: bilinear texel edges leak into the bump derivatives as a grid, pore cells go soft and ring edges dot at the boundary. Raise `uGrainScale` for a finer fibre size, or raise the bake to 2048 for hero surfaces; never rescale the mesh instead.
- **Colour-space slip.** The field is data: `NoColorSpace`, not sRGB. Tone-mapping is applied once at the end (the workshop does it in a hand-written final pass; the demo uses `ACESFilmicToneMapping`).
- **The oil finish lit the raw finish.** Materials that differ only by the `extra` snippet share one program cache key (`onBeforeCompile.toString()`), so the second material silently reuses the first program. Set a distinct `customProgramCacheKey` per finish; the Urushi wrapper does.
- **Environment lights no roughness variation.** `envMapIntensity` is ignored when only `scene.environment` is set (r163+); use `scene.environmentIntensity`. The wood needs a bright window card in the PMREM to show its roughness map; a grey dome hides it.
- **Cut faces read the same as the top.** Multiply cut faces by `1 - endgrain*(0.045+pores*0.10)` and raise their roughness `+0.14`: end grain drinks finish and stays matt, the fastest cue that this is a solid block.
- **Sharp boards float.** A box with no arris and no contact shadow looks pasted. Rest each part exactly on its support (`y = h/2`), bake the shadow map once (`shadowMap.autoUpdate=false`) and check the close-up for a gap.

*Source: 3d-wood-material (MengTo/Skills)*
