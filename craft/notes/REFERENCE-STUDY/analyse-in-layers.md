---
tags: [craft, reference-study]
summary: "the six layers, in order, for any site or video"
---
Up: [[craft/REFERENCE-STUDY]]

## Analyse in layers

3. **Analyze in layers.**
   - Story: page/app purpose, emotional arc, section order, transition between beats.
   - Screen/layout: viewport framing, grids, sticky zones, cards, media, overlays, margins, navigation, footer.
   - Motion: reveal timing, easing, parallax, masks, pinned sections, scroll scrubbing, hover/tap states, looped ambient motion, camera moves.
   - Visual design: typography, color palette, surfaces, borders, shadows, texture, iconography, image/video treatment.
   - Technical rebuild: CSS/native APIs, IntersectionObserver, Web Animations API, GSAP ScrollTrigger, Lenis, Framer Motion/Motion One, Three.js/WebGL, canvas, video currentTime scrubbing, carousels, or other domain libraries.
   - Accessibility/performance: reduced motion, mobile behavior, touch/keyboard states, lazy loading, video preload, pixel-ratio caps, static fallbacks.

> In Maverloom: for the technical layer, record what the reference uses, then name the equivalent in the motion stack (GSAP 3.13+, Lenis, three.js, vendored locally) and the motion dial level it needs (M0 to M3).

*Source: video-to-superprompt (MengTo/Skills)*
