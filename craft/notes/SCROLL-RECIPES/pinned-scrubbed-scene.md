---
tags: [craft, scroll-recipes]
summary: "one pinned scene with media and copy on a scrubbed timeline (M3)"
---
Up: [[craft/SCROLL-RECIPES]]

## Pinned scrubbed scene

Use scrubbed timelines for cinematic progression. Keep scrubbed animation linear and let the scroll position do the timing.

```js
function initProgressionScenes() {
  if (reduceMotion) return;

  gsap.utils.toArray("[data-progress-scene]").forEach((scene) => {
    const media = scene.querySelector("[data-progress-media]");
    const copy = scene.querySelectorAll("[data-progress-copy]");

    gsap.timeline({
      scrollTrigger: {
        trigger: scene,
        start: "top top",
        end: "+=140%",
        scrub: 1.1,
        pin: true,
        anticipatePin: 1,
      },
    })
      .fromTo(media, { scale: 1.08 }, { scale: 1, ease: "none" })
      .fromTo(copy, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, stagger: 0.15, ease: "none" }, 0.15);
  });
}
```

> In Maverloom: `reduceMotion` in this file's snippets is the flag defined in the Lenis wiring in `GSAP-SMOOTH-SCROLL.md` (`window.matchMedia("(prefers-reduced-motion: reduce)").matches`). A pinned scene is M3.

*Source: cinematic-scroll-storytelling (MengTo/Skills)*
