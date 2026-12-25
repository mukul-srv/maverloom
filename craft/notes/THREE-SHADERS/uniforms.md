---
tags: [craft, three-shaders]
summary: "passing values and textures"
---
Up: [[craft/THREE-SHADERS]]

## Uniforms

Update a uniform by assigning `.value` from the frame loop (`material.uniforms.time.value = 2.0;`); vectors and colors mutate in place (`material.uniforms.color.value.set(0xff0000);`). Never name a uniform `position`, `normal`, `uv`, `modelViewMatrix` or `cameraPosition` — three.js already declares those in the vertex shader, and the redeclaration is a compile error.

*Source: threejs-shaders (CloudAI-X/threejs-skills)*
