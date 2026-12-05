---
tags: [craft, three-performance]
summary: "static transforms, raycast cost, allocations"
---
Up: [[craft/THREE-PERFORMANCE]]

## CPU Work in the Loop

**Static transforms.** Every `render()` calls `scene.updateMatrixWorld()`, which visits every object and recomposes its local matrix from position, rotation and scale when `matrixAutoUpdate` is true (the default). For scenery that never moves, compose once:

```javascript
mesh.matrixAutoUpdate = false;
mesh.updateMatrix(); // bake position/rotation/scale into mesh.matrix before the first render

// later, when this object does move:
mesh.position.set(1, 2, 3);
mesh.updateMatrix(); // manual now: the renderer no longer recomposes it
```

**Raycasting.** `intersectObjects(objects, true)` walks every descendant of every object and tests each one: a layers test first, then the geometry's bounding sphere, then triangles. Narrow the input instead of filtering the output:

```javascript
const raycaster = new THREE.Raycaster();
raycaster.layers.set(1); // only objects enabled on layer 1 are tested, before any geometry work

const pickables = [];
scene.traverse((child) => {
  if (child.isMesh && child.userData.pickable) {
    child.layers.enable(1); // adds layer 1 while keeping layer 0 membership
    pickables.push(child);
  }
});

const hits = raycaster.intersectObjects(pickables, false); // an explicit list, no recursion
```

A pointermove handler that raycasts runs on every event, so this runs hot on scenes with picking. For large static geometry, the `three-mesh-bvh` package accelerates the triangle tests.

**No allocations in the loop.** Objects created per frame become garbage, and collection pauses show up as periodic frame spikes. Reuse vectors and matrices declared outside the loop:

```javascript
const timer = new THREE.Timer();
timer.connect(document);

const step = new THREE.Vector3(); // allocated once, reused every frame
const target = new THREE.Vector3(0, 1, 0);

function animate() {
  timer.update();
  step.subVectors(target, mesh.position).multiplyScalar(Math.min(timer.getDelta() * 2, 1));
  mesh.position.add(step);
  renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);
```

*Source: threejs-performance (CloudAI-X/threejs-skills)*
