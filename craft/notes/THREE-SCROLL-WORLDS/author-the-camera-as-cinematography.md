---
tags: [craft, three-scroll-worlds]
summary: "composing endpoints and paths"
---
Up: [[craft/THREE-SCROLL-WORLDS]]

## Author the camera as cinematography

Compose every chapter endpoint at desktop and mobile before interpolating.

- Store position, target, FOV, optional roll, lens shift, and responsive overrides.
- Use Catmull–Rom curves for broad continuous travel and segment interpolation for deliberate turns.
- Inspect the curve for wall penetration, ground clipping, target flips, speed spikes, and accidental close passes.
- Parameterize by chapter progress, not raw curve arc length, so story pacing remains intentional.
- Use `scrollWeight` to give important views more dwell; do not distort the camera path just to slow a section.
- Add restrained pointer parallax only after the base composition works. Clamp it and blend it out near precise transitions.
- On tall viewports, author a pullback/FOV override instead of accepting an arbitrary center crop.

Camera motion must expose new spatial relationships: approach, reveal, passage, scale change, inspection, horizon, departure. Six dolly-ins aimed at the same center are not six scenes.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
