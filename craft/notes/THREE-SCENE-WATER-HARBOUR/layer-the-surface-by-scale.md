---
tags: [craft, three-scene-water-harbour]
summary: "building swell, ripples, rain rings and lamp glints"
---
Up: [[craft/THREE-SCENE-WATER-HARBOUR]]

## Layer the surface by scale

- **Swell.** Use the same three low-amplitude waves for mesh displacement and CPU hull probes. The reference generates its GLSL from the CPU coefficients so changing a wavelength updates both paths.
- **Capillary ripples.** Tile a periodic signed slope field at several scales and orientations. Bring each rotated slope vector back into world axes. Mip-filter the textures and fade the shortest layer using the fragment's world-space footprint. Check the far bank for crawling highlights.
- **Rain.** Add expanding rings to the normals at seeded impact locations. Keep each ring inside its cell, fade its energy over its lifetime and remove it when the ring occupies less than a pixel. The demo's calm, rain and squall presets provide repeatable comparisons.
- **Lamp colour.** Compare the slope required to reflect each lamp into the eye against the actual water slope. Widen the lobe with the angular size of the emitter and pixel footprint. A wide shop sign can reach more facets than a small navigation light. Keep brightness and placement tied to the visible source.

*Source: 3d-harbour-water (MengTo/Skills)*
