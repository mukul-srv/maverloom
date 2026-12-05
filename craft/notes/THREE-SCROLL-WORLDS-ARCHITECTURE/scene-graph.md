---
tags: [craft, three-scroll-worlds-architecture]
summary: "named groups and registries"
---
Up: [[craft/THREE-SCROLL-WORLDS-ARCHITECTURE]]

## Scene graph

Use named groups that match production responsibility:

```js
const worldRoot = new THREE.Group();
worldRoot.name = "world";

const environment = new THREE.Group();
environment.name = "environment";

const landmarks = new THREE.Group();
landmarks.name = "landmarks";

const chapterSets = new THREE.Group();
chapterSets.name = "chapter-sets";

const interactives = new THREE.Group();
interactives.name = "interactives";

const atmosphere = new THREE.Group();
atmosphere.name = "atmosphere";

worldRoot.add(environment, landmarks, chapterSets, interactives, atmosphere);
scene.add(worldRoot);
```

Inside each loaded model, normalize useful names once:

```js
gltf.scene.traverse((node) => {
  node.frustumCulled = true;
  if (node.isMesh) {
    node.castShadow = shouldCast(node.name);
    node.receiveShadow = shouldReceive(node.name);
    if (node.userData.interactive) registerInteractive(node);
  }
});
```

Avoid scene traversal in the render loop. Build registries for animated objects, lights, materials, mixers, particles, and interactive proxies during loading.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
