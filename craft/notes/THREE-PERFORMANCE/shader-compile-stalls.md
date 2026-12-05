---
tags: [craft, three-performance]
summary: "first-view hitches"
---
Up: [[craft/THREE-PERFORMANCE]]

## Shader Compile Stalls

Programs build lazily: the first frame a material renders under conditions it has not seen before — a different light count, fog switched on for it — stalls while its shader compiles. Build them during loading instead:

```javascript
// during loading, before the first frame: compile everything the scene will render with
await renderer.compileAsync(scene, camera); // uses KHR_parallel_shader_compile where available

renderer.setAnimationLoop(() => {
  renderer.render(scene, camera); // material programs are ready; shadow-depth programs still build on the first shadow render
});
```

`renderer.compile(scene, camera)` issues the same builds but returns at once, so the first render still waits for any program that has not finished; prefer the async form. Changing a setting that is compiled into the shader — `transparent`, `side`, `blending`, `flatShading`, `vertexColors`, `dithering`, `premultipliedAlpha`, `alphaHash`, or adding or removing a map — needs `material.needsUpdate = true` and builds a new program, so avoid flipping these at runtime (THREE-MATERIALS.md lists them all).

*Source: threejs-performance (CloudAI-X/threejs-skills)*
