---
tags: [craft, three-r3f]
summary: "React patterns that break the frame loop or the scene"
---
Up: [[craft/THREE-R3F]]

## Common Mistakes

- `state.clock.getElapsedTime()` → `state.clock.elapsedTime`: getElapsedTime() calls getDelta() internally, which shortens the delta fiber measures for the next frame.
- `ref.current.position.x += 1` → `ref.current.position.x += 1; invalidate();`: under frameloop="demand" a bare mutation never repaints, so call `invalidate` from `useThree((state) => state.invalidate)` after imperative changes, while React prop changes invalidate themselves.
- `gl={new THREE.WebGPURenderer()}` → `gl={async (props) => { const renderer = new THREE.WebGPURenderer(props); await renderer.init(); return renderer; }}`: a renderer built without fiber's canvas draws into a canvas of its own that is never shown, and its render() throws until init() resolves, while the factory gets the Canvas's canvas and fiber renders only after it resolves.

*Source: threejs-react-three-fiber (CloudAI-X/threejs-skills)*
