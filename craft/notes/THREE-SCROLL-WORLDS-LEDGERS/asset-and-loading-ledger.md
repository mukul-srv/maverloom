---
tags: [craft, three-scroll-worlds-ledgers]
summary: "groups, sizes, memory, prefetch points"
---
Up: [[craft/THREE-SCROLL-WORLDS-LEDGERS]]

## Asset and loading ledger

| group | files | compressed size | memory estimate | required by | prefetch at | fallback |
| --- | --- | ---: | ---: | --- | --- | --- |
| critical-shell | sky, terrain, first landmark, 1K atlas | 4.2 MB | 48 MB | chapter 0 | page load | hero poster |
| archive | archive GLB, trim sheet, decals | 6.8 MB | 82 MB | chapter 1 | progress 0.35 | chapter still |
| reactor | reactor GLB, emissive atlas, steam | 8.1 MB | 96 MB | chapter 3 | progress 1.7 | chapter still |

Account for decoded texture memory, not only compressed transfer:

```text
RGBA texture memory ≈ width × height × 4 bytes × mip factor 1.33
```

A compressed 4K JPEG can still occupy roughly 85 MB decoded with mipmaps. KTX2 GPU compression changes this materially; measure the actual renderer info and browser memory behavior.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
