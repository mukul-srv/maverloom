---
tags: [craft, three-r3f]
summary: "what fiber frees on unmount and what it leaves to you"
---
Up: [[craft/THREE-R3F]]

## Disposal

Fiber disposes what it creates when it unmounts (scheduled for idle time): the object behind every JSX element, geometries, materials and textures declared as JSX children included, and the renderer it built from `gl` props or a factory. Objects passed in through props (`geometry={...}`, `map={...}`) and primitives are never disposed, and `dispose={null}` exempts an element and its children. A renderer instance you passed in is not disposed, but fiber forces its context loss on unmount, so it cannot be reused. Assets loaded through `useLoader`, `useGLTF` and `useTexture` stay cached for remounts; the hook's `clear` only drops the cache entry, so dispose the geometries, materials and textures you no longer need yourself. The module-level `dispose(object)` export calls `dispose()` on the object and on each of its own properties that has one (a mesh's geometry and material); it does not visit children, so traverse a tree yourself.

*Source: threejs-react-three-fiber (CloudAI-X/threejs-skills)*
