---
tags: [craft, three-scene-world-retrofuturistic]
summary: "blocking in the scene from a reference and placing everything along one measured path"
---
Up: [[craft/THREE-SCENE-WORLD-RETROFUTURISTIC]]

## Match the reference view and lay out the route

Pick a reference view and record where the driver is, what direction they face, lens, camera height, road grade, weather and time of day. Block in the horizon, nearest edge of road, vehicle footprint and the landmark that explains the next turn. Check the road from chase view **and** the cockpit. A gate that reads well from above can hide the exit behind its crosspiece from a driver's seat.

Lay out the route in metres. Give the road surface, colliders, curbs, buildings and landmarks one shared station system. The coastal route module (the next section) is the game's survey adapted to import Three.js directly. In a project with `three` installed, copy it next to your scene and use:

```js
import { at, carriageway, coastline, nearest } from './coastal-route.mjs';

const gate = at(coastline.marketLock, 12, 0);
const tireContact = carriageway(coastline.marketLock, 0);
const closest = nearest(tireContact.x, tireContact.z);
```

`at` locates a fixture from a survey station and scaled lateral offset. `carriageway` includes the pavement crown. `nearest` projects X/Z onto the centerline. A station runs from 0 to 1 around the loop. At the lock, the center contact is approximately (−11.720, 1.727, 63.930) m, 57 mm above the uncrowned centerline. Add the loaded radius along the local surface normal to get the hub. Within the inner 14 survey units, divide a desired physical lateral distance by `roadScale(u)` before passing it to either placement function. The sample preserves the original survey through a realignment so adjacent buildings keep their addresses. Use your own survey points for another place.

> In Maverloom: in a page the "drive" is the camera path of a scroll-driven or guided tour, and the driver's seat and cockpit are the visitor's camera; colliders matter only if the visitor steers. `three` is the vendored copy.

*Source: build-retrofuturistic-3d-worlds (MengTo/Skills)*
