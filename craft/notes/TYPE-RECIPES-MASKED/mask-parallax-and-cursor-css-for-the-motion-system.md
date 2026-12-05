---
tags: [craft, type-recipes-masked]
summary: "the stylesheet the motion-system snippets assume"
---
Up: [[craft/TYPE-RECIPES-MASKED]]

## Mask, parallax and cursor CSS for the motion system

```css
html.has-motion [data-motion-text],
html.has-motion [data-reveal],
html.has-motion [data-reveal-item],
html.has-motion [data-image-reveal] {
  visibility: hidden;
}

.motion-line-mask,
.motion-word-mask {
  display: inline-block;
  overflow: hidden;
  vertical-align: top;
}

.motion-line,
.motion-word {
  display: inline-block;
  will-change: transform, opacity, filter;
}

[data-image-reveal] {
  overflow: hidden;
}

[data-parallax-image] {
  display: block;
  width: 100%;
  height: 115%;
  object-fit: cover;
  will-change: transform;
}

[data-cursor] {
  position: fixed;
  left: 0;
  top: 0;
  z-index: 9999;
  pointer-events: none;
  mix-blend-mode: difference;
  transform: translate3d(-50%, -50%, 0);
  will-change: transform;
}

@media (prefers-reduced-motion: reduce), (pointer: coarse) {
  [data-cursor] {
    display: none;
  }
}
```

> In Maverloom: do not ship the first rule (`html.has-motion ... { visibility: hidden }`): it hides content from the stylesheet. The `fromTo` calls in the snippets set the start states by script. `mix-blend-mode: difference` on the cursor is one look, not a requirement.

*Source: cinematic-gsap-lenis-motion-system (MengTo/Skills)*
