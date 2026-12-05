---
tags: [craft, scroll-recipes]
summary: "what enters first, the order to add motion in"
---
Up: [[craft/SCROLL-RECIPES]]

## Choreography rules and build order

- Hero: background or media starts first, headline lines second, supporting copy third, CTA last.
- Sections: label first, heading second, media third, cards/details last.
- Pinned scenes: one idea per viewport. Avoid stacking too many simultaneous transforms.
- Parallax: background slower, foreground slightly faster, text mostly stable.
- Cursor and hover effects should support navigation intent, not fight it.

### Build Order
1. Build the static page first.
2. Add preloader and hero entrance.
3. Add split text reveals.
4. Add section-by-section reveals.
5. Add sticky card stack progression.
6. Add parallax layers.
7. Add scrubbed pinned scenes only where the story needs them.
8. Add reduced-motion and touch fallbacks.
9. Run browser QA across desktop and mobile.

*Source: cinematic-gsap-lenis-motion-system (MengTo/Skills); cinematic-scroll-storytelling (MengTo/Skills)*
