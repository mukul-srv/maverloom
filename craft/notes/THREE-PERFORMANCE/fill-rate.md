---
tags: [craft, three-performance]
summary: "pixel ratio, overdraw, shadow maps"
---
Up: [[craft/THREE-PERFORMANCE]]

## Fill Rate

Fill rate is fragment work: pixels shaded per frame. The drawing buffer is `width × ratio` by `height × ratio` pixels, so shading cost scales with the pixel ratio squared — a 3× display shades 9× the pixels of 1×. Cap it with `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))`.

**Shadow maps.** Each shadow-casting light renders its casters into a depth texture every frame while shadow updates are on. The defaults are small (512 by 512); raise them knowingly, and freeze them for static scenery with `renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;` (WebGLRenderer), or per light with `sun.shadow.autoUpdate = false; sun.shadow.needsUpdate = true;` (both renderers).

Each shadow-casting light adds its own pass, and those draws appear in `info.render.calls`: it re-draws every `castShadow` object inside its shadow camera's frustum, a PointLight once per cube face the object falls in (up to six), and with `VSMShadowMap` the `receiveShadow` objects too, plus two blur draws. Tight shadow camera bounds (`sun.shadow.camera.left`, `right`, `top`, `bottom`, then `sun.shadow.camera.updateProjectionMatrix()`) cut the casters drawn; the map size sets each pass's fill cost.

*Source: threejs-performance (CloudAI-X/threejs-skills)*
