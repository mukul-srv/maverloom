---
tags: [craft, three-scene-world-painterly]
summary: "ridgelines, cloud volumes, smoke, dust and trees"
---
Up: [[craft/THREE-SCENE-WORLD-PAINTERLY]]

## Build depth in the landscape and air

Start with broad ridgelines at distinct distances. The project adapted Hida elevation and aerial data for the main shape, used additional regional elevation for the far range, and spent survey geometry on the nearest buttresses. Cut bedding planes across adjacent faces. Continue fractures around corners, recompute shared normals and re-seat roots and firs after displacement. Test the open silhouette and its cast shadow. A plausible near cliff needs an outcrop you can recognize again from another viewpoint.

Keep separate density fields for the low inversion and cloud in the upper pass. Intersect each volume with the view ray. Limit its far distance using the opaque scene depth in the same coordinate system. Integrate optical depth along the segment, using transmittance T = exp(−Σ density × extinction × step length). Use light visibility along the sun direction to shape scatter. Leave clear intervals where a dark intervening ridge shows through the bank.

Keep incense smoke local to the censer, with a narrow source and a widening drifting plume. Place dust in illuminated pockets. Let near maple leaves rotate around their own axes as they fall and pass behind posts. Inspect occlusion while the player moves. A screenshot alone cannot establish whether these effects occupy the correct depth.

For near trees, carry bark coordinates across branch junctions, give leaves petioles, model blade folds and vary transmission with thickness. Use botanical mesh or scan detail for the windward fir, then switch to a cheaper representation at distance. Preserve gaps between boughs. In dense stands, group instances spatially so off-camera crowns can be culled.

*Source: 3d-kasumidera-ultra-realism (MengTo/Skills)*
