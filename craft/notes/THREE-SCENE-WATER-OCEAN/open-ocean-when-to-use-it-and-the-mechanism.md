---
tags: [craft, three-scene-water-ocean]
summary: "before building a sea with a moving camera and a horizon"
---
Up: [[craft/THREE-SCENE-WATER-OCEAN]]

## Open ocean: when to use it and the mechanism

For riverbeds, water wrapping around stones and small cascades, follow the shallow creek recipe in THREE-SCENE-WATER-HARBOUR.md.

Use the ocean module for an open sea seen by a moving camera, with a horizon and a sun. Reach for something else in these cases:

- **Mirror-flat water seen from the waterline with no mesh:** a full-screen analytic water plane is cheaper.
- **Ripples that follow the cursor on a UI surface:** use a cursor-ripple shader (see EFFECTS.md).
- **A small pool that reacts to touch:** use a ping-pong height field.

**Shade the sea per pixel from the analytic derivatives of a deep-water Gerstner sum, and fade each wave out once its wavelength falls below the pixel footprint.** The per-pixel derivatives keep the glitter and foam sharp on a mesh whose triangles are 30 m wide at the horizon. The footprint fade stops the far sea from boiling into moiré.

> In Maverloom: a 3D scene is a Motion 3 set-piece over a page that is complete without it. Keep a poster still in the markup for phones, reduced motion and no WebGL, and load the vendored three.js, not unpkg; colours and type named here are the demo's example.

*Source: 3d-ultra-realistic-water (MengTo/Skills)*
