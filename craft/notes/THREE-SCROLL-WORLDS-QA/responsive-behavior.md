---
tags: [craft, three-scroll-worlds-qa]
summary: "viewports and what must survive"
---
Up: [[craft/THREE-SCROLL-WORLDS-QA]]

## Responsive behavior

Test at least:

- 1440×900 desktop;
- 768×1024 portrait tablet;
- 390×844 phone;
- one very wide desktop and one short landscape phone when the audience makes them relevant.

Verify:

- camera endpoints use responsive authored overrides;
- the focal landmark remains visible beside/behind copy;
- UI and 3D interaction targets do not collide;
- mobile serves its intended quality tier and textures;
- orientation changes preserve exact progress and rebuild curves once;
- URL-bar height changes do not remeasure the story and jump scroll;
- DPR changes between displays resize renderer and post targets safely;
- foreground density and particle count reduce without erasing identity;
- the page does not create horizontal overflow unless the composition explicitly owns it.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
