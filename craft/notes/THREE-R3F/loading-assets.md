---
tags: [craft, three-r3f]
summary: "useGLTF, useTexture, Suspense, progress"
---
Up: [[craft/THREE-R3F]]

## Loading Assets

Loading hooks suspend; put the boundary above them and the fallback shows while they load.

- `useGLTF(url)` loads through the GLTFLoader drei ships with (three-stdlib), with Draco and meshopt enabled by default; the Draco decoder comes from a pinned gstatic URL (`useGLTF.setDecoderPath` retargets it, `useGLTF(url, false)` disables it). `useGLTF.preload(url)` warms the cache. The result carries `scene`, `animations`, `cameras` plus `nodes`/`materials`/`meshes` lookup maps. For several copies of a skinned model, clone it once per component with `useMemo(() => SkeletonUtils.clone(scene), [scene])` (`import * as SkeletonUtils from "three/addons/utils/SkeletonUtils.js"`) and mount each clone in its own primitive.
- `useTexture(input)` loads one URL, an array (`const [a, b] = useTexture([x, y])`) or a keyed object; fiber sets sRGB color space on LDR (RGBA8) color maps assigned through props — `map`, `emissiveMap`, `envMap` among them — so color maps work without manual `colorSpace`, and scalar maps keep NoColorSpace.
- `useProgress` is a plain store, so a component outside the Canvas can read it in the DOM.

> In Maverloom: nothing loads from a remote host. Call `useGLTF.setDecoderPath()` with the locally vendored Draco decoder folder, and give `Environment` a local HDR through `files`, because `preset` downloads its file from a remote host in current drei releases (check the version in use).

*Source: threejs-react-three-fiber (CloudAI-X/threejs-skills)*
