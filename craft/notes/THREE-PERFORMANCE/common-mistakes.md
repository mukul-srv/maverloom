---
tags: [craft, three-performance]
summary: "measurements and optimisations that mislead"
---
Up: [[craft/THREE-PERFORMANCE]]

## Common Mistakes

- `renderer.info.autoReset = false` → `renderer.info.autoReset = false; function animate() { renderer.render(scene, camera); console.log(renderer.info.render.calls); renderer.info.reset(); }`: with autoReset off, nothing clears the counters unless reset() runs once per frame after the last render(), so they accumulate across frames.
- `webgpuRenderer.info.render.calls` → `webgpuRenderer.info.render.drawCalls`: under WebGPURenderer, render.calls counts render passes since the app started, while drawCalls counts this frame's draw calls; WebGLRenderer has no drawCalls, and its render.calls is the per-render() draw count.
- `THREE.Object3D.DEFAULT_MATRIX_AUTO_UPDATE = false` → `scene.traverse((child) => { child.matrixAutoUpdate = false; child.updateMatrix(); })`: the global defaults were deprecated in r188; set matrixAutoUpdate on the objects that never move.
- `const ms = await renderer.resolveTimestampsAsync()` → `gpuTimer.begin(); renderer.render(scene, camera); const timing = await gpuTimer.end();`: resolveTimestampsAsync() and the trackTimestamp option were deprecated in r188 and only log a warning; GPUTimer replaces them.
- `const hits = raycaster.intersectObjects(scene.children, true)` → `pickables.forEach((object) => object.layers.enable(1)); raycaster.layers.set(1); const hits = raycaster.intersectObjects(pickables, false);`: the recursive call walks and tests every descendant on every event, while the layers check runs before each object's geometry test and an explicit list never visits the rest of the scene.

*Source: threejs-performance (CloudAI-X/threejs-skills)*
