---
tags: [craft, three-scroll-worlds]
summary: "local interactions and DOM mirrors"
---
Up: [[craft/THREE-SCROLL-WORLDS]]

## Add interactions without fighting scroll

Scroll owns macro movement. Pointer, touch, and keyboard interactions own local response.

- Use raycasting against named proxy meshes, not every decorative triangle.
- Define `idle`, `hover`, `focused`, `active`, and `unavailable` states for each interactive object.
- Let hover warm light, shift material response, reveal a label, or trigger a short animation; do not move the scroll camera away from its path.
- Pause or soften pointer parallax while the user drags a control or activates a hotspot.
- Gate interactions by exact chapter visibility and depth; hidden objects must not capture events.
- Mirror every essential hotspot with a DOM button or link in document order. Give it a visible focus state and synchronize its state with the 3D object.
- On touch, use tap-to-focus then tap-to-activate when accidental activation would be costly. Keep hit targets at least 44 CSS px in the DOM proxy.
- Make decorative particle trails and cursor effects optional, camera-relative where appropriate, and disabled for coarse pointers or reduced motion.

Write the interaction matrix before implementation; use the pattern in THREE-SCROLL-WORLDS-LEDGERS.md.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
