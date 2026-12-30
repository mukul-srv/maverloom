---
tags: [craft, three-r3f]
summary: "handlers on meshes and the event object"
---
Up: [[craft/THREE-R3F]]

## Pointer Events

Put `onClick`, `onPointerOver`, `onPointerOut` and the other handlers on any mesh or group. Every object under the pointer gets the event, nearest first, until a handler calls `event.stopPropagation()`.
Pointer events work under any renderer: the default raycaster tests CPU geometry in `intersectObject(object, true)`. Pass `raycaster={{ params: { Line: { threshold: 0.1 } } }}` to tune it.

*Source: threejs-react-three-fiber (CloudAI-X/threejs-skills)*
