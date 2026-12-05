---
tags: [craft, imagery-icons-perf]
summary: "WebGL cost, fonts, image sizing, layout shift, scripts"
---
Up: [[craft/IMAGERY-ICONS-PERF]]

## Usual fixes

- **WebGL cost (tech only; 0 contexts on kind other).** At most 4 live contexts per page (house rule): the one effect or big scene plus a dealt moment's own canvas, each showing a poster first, mounted at load or lazily as its section nears the screen (an IntersectionObserver only mounts, it never starts or stops visible motion). One sample per CSS px or less (0.75 when large), about 1.5 megapixels, pixel ratio 1.5 at most; noise, particles and ray marching at half resolution and 30fps or less; drop the pixel ratio when frames take over 21 to 24ms. Every WebGL piece keeps its still when its shader fails.
- **Draw still grounds once.** A ground that does not move is drawn one frame, kept as a picture, its context released.
- **Fonts.** At most four font files (`SECTIONS-LAYOUT.md` (Type ladder and weights)): preload the regular and the display weight, `font-display: swap`, request only used weights.
- **Size images.** AVIF or WebP through `srcset` at 2x the shown width, never more (a full-bleed hero 2880w at 1440, 780w at 390), the hero under 400 KiB and every other photograph under 250 KiB (the check warns at 350 for one image), the page's images under 2,400 KiB at 1440 (the table's FAIL; 1,200 warns), `width` and `height` (or an `aspect-ratio`) on every one and a `--g-alt` fill while it loads. Lazy and `decoding="async"` below the first screen, never lazy in it; the hero eager with `fetchpriority="high"`. A photo below the fold is an `<img>`, not a CSS background. A place with 8 to 20 photographs stays fast this way.
- **No shift (CLS under 0.1).** Reserve space for images, nav and counters. Animate transform and opacity (colours too); `background-position` only on small text spans; never height, padding or layout. Import only modules the page mounts.
- **Scripts.** Deferred modules, no scroll listeners, no layout reads in move handlers. No entry gate or loader; kind other loads no animation library and no WebGL; a real-time 3D model stays near 2 MB compressed with a poster; video ships separate phone and desktop files.

> In Maverloom: the lines limiting WebGL, animation libraries and scroll listeners to tech pages are house style: the Motion dial decides, with GSAP, Lenis and three.js vendored locally. The budgets themselves hold at every Motion level.

*Source: taste-skill (Leonxlnx/taste-skill)*
