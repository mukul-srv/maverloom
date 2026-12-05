---
tags: [craft, scroll-recipes]
summary: "opening loader that hands off into the hero (M2)"
---
Up: [[craft/SCROLL-RECIPES]]

## Preloader sequence

Use a preloader to set the cinematic tone, then hand off into the hero reveal.

```js
function initPreloader() {
  const loader = document.querySelector("[data-preloader]");
  const bar = document.querySelector("[data-preloader-bar]");
  if (!loader) return Promise.resolve();

  if (reduceMotion) {
    loader.remove();
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => {
        loader.remove();
        resolve();
      },
    });

    tl.fromTo(bar, { scaleX: 0, transformOrigin: "left" }, { scaleX: 1, duration: 1.1 })
      .to(loader, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, "+=0.15");
  });
}
```

> In Maverloom: the preloader element is created by script inside `prefers-reduced-motion: no-preference`, not authored in the static markup, so with no JavaScript or a failed script nothing covers the page.

*Source: cinematic-scroll-storytelling (MengTo/Skills)*
