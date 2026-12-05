---
tags: [craft, three-scene-material-paper]
summary: "fringe fibres vanish, relief changes with distance, textures arrive dark"
---
Up: [[craft/THREE-SCENE-MATERIAL-PAPER]]

## Paper gotchas, symptom first

- **Fringe fibres vanish or a solid black fringe appears beyond the edge.** `alphaTest` cuts anything under 0.5. Use `alphaToCoverage: true` with `alphaTest` 0 and antialias on; four MSAA samples dither the partial alpha. Give the shadow depth material its own `alphaMap` and `alphaTest: 0.5`.
- **A big black hairy shape beside the paper is not a bug.** It is the sheet's shadow on the wall. Light the wall with a fill or a faint emissive so the shadow reads brown.
- **Relief looks stronger far away and vanishes in macro.** three's `perturbNormalArb` normalises the surface derivatives, so slope depends on pixel size. Replace `bumpmap_pars_fragment` with the un-normalised Mikkelsen form and give the height in world units.
- **Edge-age or ink texture arrives premultiplied and dark.** Never upload data through a canvas texture with alpha. Merge four canvases through `getImageData` into a `DataTexture` (rows reversed, `flipY` false).
- **A blurred edge band is missing on Safari.** `ctx.filter` is unreliable; draw the shape offset by 20000 px with `shadowOffsetX = -20000` so only its blur lands.
- **Half-float target resolves to blocky tiles.** MSAA on it; use `samples: 0`.
- **The rolled corner shows nothing.** Face-on, a 65 degree roll is foreshortened; sway the camera by 0.3 unit at distance 6 or rake the key to about 54 degrees.
- **Fibre swirls read as marbling at overview.** The rotation field is too strong; 1.5 rad is the cap, 1.9 reads as floral.

*Source: 3d-paper-material (MengTo/Skills)*
