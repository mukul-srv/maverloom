---
tags: [craft, three-scene-material-paper]
summary: "the edge, thickness, fibre lattice, transmission and ink decisions"
---
Up: [[craft/THREE-SCENE-MATERIAL-PAPER]]

## Paper rules and the failure each prevents

- **Cut the outline from four independent tear lines, never a rectangle with a wobble.** A single sine or noise edge reads as a CSS wave; `tearLine` runs straight, turns, runs again. Give cut sides amplitude 3-4, torn sides 60-100.
- **Pull fibres past the edge and paint them as partial coverage.** A hard alpha edge reads as scissors. Fibres are 0.3-0.7 px wide at 30-75% alpha; on a dark wall they show as pale hairs.
- **Stack three offset copies behind the front layer, tinted 0.8-0.94 of the paper.** One quad has no thickness and shows nothing side-on. Keep the offset at 0.0045-0.011 unit; more reads as cardboard.
- **Warp and rotate the fibre lattice.** Two orthogonal ridged families read as scratched glass or a crosshatch, especially raking-lit.
- **Drive transmission from the same fields as the albedo.** A flat emissive constant reads as a lamp inside a card; thin formation must glow, fibre bundles and ink must hold light back.
- **Fade the toast band to zero beyond the edge.** Toasting the fray turns pulled-out fibres brown-black against a dark wall.
- **Bleed ink with a halo below the ink threshold and let fibre and formation carry it over.** A blurred halo alone is out-of-focus ink; `smoothstep(0.62,0.85, halo + fibre*0.4 + (0.5-form)*0.5)` wicks along strands. Guard the term with `smoothstep(0.03,0.16, halo)` or fibres far from any ink go black.
- **Round the bark flecks.** Kibori's cell hash gives squares at macro; multiply by an ellipse `smoothstep(0.5,0.12,length((fract(q*cell)-0.5)*vec2(1,1.9)))`.
- **Bake a window for macro.** A base map at 7 px/mm turns to fog at 22 px/mm; a tiled 512 px paper tile shows its seam.

*Source: 3d-paper-material (MengTo/Skills)*
