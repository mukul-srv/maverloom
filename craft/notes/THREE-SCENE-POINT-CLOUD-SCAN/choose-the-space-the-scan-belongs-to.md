---
tags: [craft, three-scene-point-cloud-scan]
summary: "deciding whether the scan is fixed in the world or attached to the object, before any shader work"
---
Up: [[craft/THREE-SCENE-POINT-CLOUD-SCAN]]

## Choose the space the scan belongs to

Choose the space the scanner belongs to. A district pulse stays where the player triggered it, even as the camera moves. A character scan stays attached to the turning body. Use a single signed distance to drive the dots, edges and solid surface. The sign tells every pass which side has been scanned.

> In Maverloom: a 3D scene is a Motion 3 set-piece over a page that is complete without it. Keep a poster still in the markup for phones, reduced motion and no WebGL, and load the vendored three.js, not unpkg. The source is a driving game: "the player" is the visitor, or whatever in the page triggers the scan (a button, a section entering view).

*Source: build-point-cloud-scan (MengTo/Skills)*
