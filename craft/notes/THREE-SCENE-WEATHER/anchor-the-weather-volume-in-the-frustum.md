---
tags: [craft, three-scene-weather]
summary: "starting any rain or snow system"
---
Up: [[craft/THREE-SCENE-WEATHER]]

## Anchor the weather volume in the frustum

Weather fails in two ways: the particles miss the camera entirely, or every state is a separate system that shares nothing. Both are avoidable.

The first version of any rain system puts a world-sized box of particles around the origin and looks empty. With a long lens the camera sees a narrow cone, so almost every drop is off-camera.

Build a small volume and carry it in front of the camera, facing the way the camera faces:

```js
const WX_W = 17, WX_D = 50, WX_TOP = 40;         // narrow, deep, tall
function anchor(o) {
  const fx = -Math.sin(camAz), fz = -Math.cos(camAz);
  o.position.set(cam.position.x + fx * 46, 0, cam.position.z + fz * 46);
  o.rotation.y = camAz;
}
```

Set `frustumCulled = false` on it — you are moving it every frame and the bounding sphere will fight you.

> In Maverloom: a 3D scene is a Motion 3 set-piece over a page that is complete without it. Keep a poster still in the markup for phones, reduced motion and no WebGL, and load the vendored three.js, not unpkg; colours and type named here are the demo's example.

*Source: threejs-weather (MengTo/Skills)*
