---
tags: [craft, three-scroll-worlds-architecture]
summary: "loaders, asset groups, compile before reveal, texture residency"
---
Up: [[craft/THREE-SCROLL-WORLDS-ARCHITECTURE]]

## Asset pipeline

Prefer glTF/GLB with Meshopt or Draco where it materially reduces transfer, and KTX2/Basis for GPU-ready textures.

```js
const ktx2 = new KTX2Loader()
  .setTranscoderPath("/basis/")
  .detectSupport(renderer);

const draco = new DRACOLoader().setDecoderPath("/draco/");

const loader = new GLTFLoader()
  .setKTX2Loader(ktx2)
  .setDRACOLoader(draco)
  .setMeshoptDecoder(MeshoptDecoder);
```

Pin loader versions to the Three.js runtime version. A mismatched loader and core build can fail only on compressed assets, making the problem look like corrupted media.

### Load by groups

```js
class AssetGroup {
  constructor(id, urls) {
    this.id = id;
    this.urls = urls;
    this.state = "idle";
    this.assets = new Map();
  }
}
```

Maintain `idle → queued → loading → ready | failed → retired`. Retire only disposable chapter-local assets; never retire a landmark still visible from later frames.

Decode and compile before reveal:

```js
await loadGroup(group);
scene.add(group.root);
await renderer.compileAsync(scene, camera);
group.state = "ready";
```

Where `compileAsync` is unavailable, render a hidden or occluded warm-up frame. Avoid first-use shader compilation during a visible scroll seam.

### Texture residency

- Keep one material/texture instance per shared asset.
- Release object URLs after loaders consume them.
- Dispose chapter-local render targets and textures when their group retires.
- Do not dispose shared resources from a single mesh destructor; reference-count them or dispose at world teardown.

> In Maverloom: the decoder and transcoder paths point at locally vendored copies from the same three.js release.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
