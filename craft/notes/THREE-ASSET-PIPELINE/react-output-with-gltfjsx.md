---
tags: [craft, three-asset-pipeline]
summary: "turning a model into a JSX component"
---
Up: [[craft/THREE-ASSET-PIPELINE]]

## React Output with gltfjsx

`gltfjsx` turns a model into a React Three Fiber component — declarative JSX you can edit, instead of a loaded black box:

```bash
npx gltfjsx model.glb --transform
```

This writes `Model.jsx` (a component for @react-three/fiber; `--types` for a .tsx) and, because of `--transform`, also rewrites the asset: `model-transformed.glb` gets palette materials, joined meshes, welded and pruned geometry, Draco compression, and textures re-encoded as WebP, capped at `--resolution` (1024 by default) — normal maps are re-encoded as JPEG, capped at 2048 px or `--resolution`, whichever is larger — and the generated component loads that file. Add `--simplify` with `--ratio` and `--error` for simplification. The component side (Canvas, Suspense, useGLTF) is THREE-R3F.md.

*Source: threejs-asset-pipeline (CloudAI-X/threejs-skills)*
