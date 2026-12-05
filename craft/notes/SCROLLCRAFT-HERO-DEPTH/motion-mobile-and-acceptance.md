---
tags: [craft, scrollcraft-hero-depth]
summary: "choreographing the planes with restraint, art-directing the phone separately, and the checks the hero must pass"
---
Up: [[craft/SCROLLCRAFT-HERO-DEPTH]]

## Motion, mobile and acceptance

### Choreograph restrained motion

- Use one coherent camera idea and purposeful transitions. Premium means controlled movement and good timing, not constant movement everywhere.
- Native sticky scrolling with independently transformed planes can provide depth without WebGL or a generated video. Choose heavier tools only when they improve the requested experience.
- Keep essential copy and calls to action as semantic HTML. Establish deliberate layer order for typography, subject, foreground, and atmosphere.
- Prefer composited transforms and opacity, a shared scroll progress value, and requestAnimationFrame updates. Avoid rendering the whole page again on every scroll tick.
- Subtle pointer response is optional. It must not be the only way to experience the hero. Never capture or lock the desktop cursor for this effect.
- Pause offscreen ambient work. Honor reduced-motion preferences and provide a usable static composition without extra pinned scroll space or hidden essential content.
- Load the required scene assets together before switching from a complete poster fallback. Avoid partial scenes, flashes, ghost subjects, or a broken hero when a layer fails.

### Art-direct mobile separately

Do not merely shrink the desktop composition. Adjust crop, subject position, contact-point pivot, type size, layer order, travel, and scroll duration as needed. Typography may sit above the subject on mobile even when it passes behind the subject on desktop. Preserve depth without hiding the headline, pushing the subject offscreen, or causing horizontal overflow.

### Acceptance

Use the verification tools and permissions applicable to the build. Inspect the actual opening, an intermediate scroll position, the final hero transition, and the mobile composition. Check:

- Distinct layers visibly move at different rates.
- No duplicate subjects, holes, cutout halos, floating contact points, or abrupt seams appear.
- The opening headline is readable, and the scroll produces a clear change in what the visitor sees or understands.
- The scene resolves cleanly into the next section.
- Mobile and motion-off states remain complete and usable.
- Assets load, and controls still work.

A successful build or transform unit test alone does not prove the visual effect is good. If visual verification could not be performed, state that limit instead of claiming it was checked.

*Source: scroll-craft (nateherkai/scroll-craft)*
