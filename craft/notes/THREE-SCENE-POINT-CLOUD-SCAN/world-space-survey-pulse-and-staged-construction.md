---
tags: [craft, three-scene-point-cloud-scan]
summary: "a pulse that stays where it was triggered, or a structure that shows its planned cage and then assembles"
---
Up: [[craft/THREE-SCENE-POINT-CLOUD-SCAN]]

## World-space survey pulse and staged construction

Latch the player's world position at trigger time. Use `behind = radius - distance(worldPosition, origin)`; use XZ distance for a cylindrical street survey when rooftops should light at the same time as the pavement. Use the same distance in building edges, road markings and construction materials. A useful starting envelope is `smoothstep(-lead, 0.0, behind) * (1.0 - smoothstep(0.0, trail, behind))`, with a short lead and a longer trail. Verify that turning or moving the camera leaves the ring fixed in the scene.

Cache coarse architectural edges per geometry and gather nearby instances once per pulse. Carry each instance transform into world space. Long, unsegmented faces benefit from a procedural grid evaluated per fragment in local surface coordinates. Keep the occupied city solid and add the survey light over its existing material. At a construction site, show the planned cage first, then bring in physical parts in build order, such as supports, deck and fixtures. Give each part a stored final transform so triggering twice yields the same final structure.

The driving game's district scan swept about 215 world units over 6.4 seconds. Its construction parts started at staggered times and settled into place while the temporary cage faded. Scale distance and duration to the new scene.

> In Maverloom: the trigger position is the object or point the visitor acted on; "drive through" means move the camera through. The 215 units and 6.4 seconds are the source game's scale.

*Source: build-point-cloud-scan (MengTo/Skills)*
