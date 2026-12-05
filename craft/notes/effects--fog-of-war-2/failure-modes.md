---
tags: [craft, fog-of-war-2]
summary: "spokes, seams, sliding fog, elevation, gates, vanishing enemies, low props, menu leaks, performance"
---
Up: [[craft/effects/fog-of-war-2]]

## Failure modes

### Visible spokes

Cause: one angular lookup sample controls a fully dark wall wedge.

Fix: increase wall-edge softness, add five-tap angular smoothing, and reduce obstacle darkness. Preserve full radial darkness only at the outer vision range.

### Angle seam

Cause: clamped horizontal texture wrapping or inconsistent angle normalization.

Fix: use repeat wrapping and normalize angles with `fract(angle + 1)`.

### Fog slides during camera motion

Cause: screen-space radius or stale ground-corner uniforms.

Fix: reconstruct world XZ from the camera corners every enabled frame.

### Fog distorts across elevation

Cause: one player-height plane is being stretched over sloped or multi-level terrain.

Fix: reconstruct against the authoritative walkable surface, terrain, or depth data. Do not ship the flat-plane shortcut where gameplay elevation is visible.

### Gates remain opaque after opening

Cause: perception uses a copied or disconnected blocker list.

Fix: consume the authoritative runtime obstacle objects and toggle their `active` state with the gate.

### Enemies freeze or disappear permanently

Cause: actor-root visibility is being used as player perception.

Fix: preserve actor-root lifecycle visibility and hide only renderable descendants.

### Low props block sight

Cause: the intersection checks only XZ.

Fix: evaluate hit Y against the obstacle's vertical span.

### Fog leaks into menus or captures

Cause: the overlay is disabled after an early render branch.

Fix: hide it before branches and gate it explicitly by state.

### Performance regresses

Cause: per-ray meshes, per-frame allocations, a second renderer, or post-processing.

Fix: retain one fixed array, one byte texture, one full-screen shader, and a movement/time-throttled CPU fill.

*Source: implement-fog-of-war (MengTo/Skills)*
