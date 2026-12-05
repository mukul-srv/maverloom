---
tags: [craft, three-scroll-worlds-architecture]
summary: "rig hierarchy, position and target curves, responsive camera, collision guard"
---
Up: [[craft/THREE-SCROLL-WORLDS-ARCHITECTURE]]

## Camera rig

Separate the authored camera from local input offsets:

```text
cameraRig
  pathRig          authored position and orientation
    inputRig       pointer/device micro-parallax
      camera       projection and post effects
```

Do not add pointer offsets directly to waypoint data.

### Position and target curves

```js
const positionCurve = new THREE.CatmullRomCurve3(
  chapters.map(c => new THREE.Vector3(...c.camera.position)),
  false,
  "centripetal",
  0.5
);

const targetCurve = new THREE.CatmullRomCurve3(
  chapters.map(c => new THREE.Vector3(...c.camera.target)),
  false,
  "centripetal",
  0.5
);
```

Map each segment deliberately. A single global `curve.getPoint(progress / lastIndex)` gives every chapter equal parametric space even when `scrollWeight` differs; that is fine when the conductor already expresses fractional chapter progress. Sample per segment if chapters need different curve types or easings.

Avoid interpolating Euler angles. Interpolate position and target, then call `lookAt`; or author quaternions and use `slerp` when roll is intentional.

### Responsive camera

Resolve a camera endpoint from the active breakpoint before curve construction. Do not linearly blend from a desktop curve to a mobile curve during a normal resize; rebuild the curve and preserve the exact chapter progress.

For an emergency tall-screen correction:

```js
const tall = Math.max(0, innerHeight / innerWidth - 1.15);
resolvedPosition.addScaledVector(viewDirection, -tall * pullback);
resolvedFov += tall * fovOpen;
```

Author explicit overrides for hero and close-interior frames. Formula-only corrections cannot know where the copy or landmark sits.

### Collision guard

Sample each camera segment offline or in debug mode. Cast a sphere or several rays from the previous sample to the next against coarse environment proxies. Flag points whose clearance falls below the camera near-plane plus a design margin.

Do not run dense world collision every frame for a fixed authored route.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
