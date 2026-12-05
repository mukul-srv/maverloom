---
tags: [craft, three-scene-water-harbour]
summary: "starting a sheltered waterfront, canal or quay"
---
Up: [[craft/THREE-SCENE-WATER-HARBOUR]]

## Harbour water: put the water in the scene

Start with the view that exposes the effect. Put one piling through the surface, a bright sign on the far quay and a boat between them. At water level the piling should meet its reflection, the sign should break into moving facets and the boat should leave a trail along the route it actually took.

Copy the water implementation into the project. It accepts the project's Three.js engine and the matching Reflector addon. The offline demo includes Three.js r180. The implementation assumes WebGL 2, conventional WebGL depth, an above-water perspective camera and a level XZ surface. Keep the water directly under the identity scene root. Size it to cover the navigable water and both camera views.

```js
import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import './harbour-water.js';

const water = globalThis.HarbourWater.create(THREE, Reflector, {
  size: 100, segments: 128, level: 0, mirrorWidth: 768, mirrorHeight: 432
});
scene.add(water.mesh);
water.setWeather(0.88, 0.76); // wind and rain intensities
water.setLights([{
  position: quayLamp.getWorldPosition(new THREE.Vector3()),
  color: 0xffaf64, power: 22, radius: 0.15
}]);
```

Call `water.setTime(simulationSeconds)` before sampling heights or rendering each frame. Pass the same clock to the hull, wake and renderer. The water uses metres. Set `level` to the channel elevation and allow sufficient mesh subdivisions for the short swells. Reuse the host renderer, camera and animation loop. Call `water.dispose()` when unloading the surface.

> In Maverloom: a 3D scene is a Motion 3 set-piece over a page that is complete without it. Keep a poster still in the markup for phones, reduced motion and no WebGL, and load the vendored three.js, not unpkg; colours and type named here are the demo's example. The water implementation is not carried whole; its shader and CPU twin are excerpted below.

*Source: 3d-harbour-water (MengTo/Skills)*
