---
tags: [craft, three-scene-world-architecture]
summary: "writing the repeating facade bay"
---
Up: [[craft/THREE-SCENE-WORLD-ARCHITECTURE]]

## Define a bay in its own coordinates

Use local X across a facade, Y up, and local +Z facing out. With this convention, the same function can generate front, side and rear elevations by changing the parent transform. Derive the bay span from the face width and the end margins.

```js
const count = Math.max(1, Math.round((faceWidth - 2 * endMargin) / targetBay));
const span = (faceWidth - 2 * endMargin) / count;
const centerX = i => -faceWidth / 2 + endMargin + (i + 0.5) * span;
```

Choose a sensible end margin before evaluating this formula on a narrow face. Build one convincing bay with a sill, recessed pane, mullions, reveal and spandrel. Repeat it around the structural grid, reserving whole bays for doors and service openings. End the facade cleanly at corners. Let exposed beams bear on columns and align drainage, equipment feet and awning brackets with real attachment points.

For a shop or control room the camera approaches, place a rear wall and one legible interior object behind the glass. At a distance, use opaque glazed bays or an emissive room atlas. Seed occupied windows by building, floor and bay so the same rooms stay lit when the camera returns.

*Source: 3d-modular-buildings (MengTo/Skills)*
