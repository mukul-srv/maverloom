---
tags: [craft, html-motion-pieces]
summary: "screenshots at chosen seconds or frozen frames, at 2x"
---
Up: [[craft/HTML-MOTION-PIECES]]

## Shooting frames

```text
Screenshots of a demo window at chosen moments, at 2×, to compare with
   the real app's references.

   node shoot.mjs <url> <out-prefix> [--at 1,2.5,4] [--width 1000] [--height 760]
                  [--selector .hd-win] [--frozen] [--reduced] [--light]

   Without --frozen it waits in real time and shoots at each second after
   load (the page's clock plays). With --frozen it seeks instead: the page
   must expose its clock as window.__hd (useStepClock's value, or the
   vanilla HTMLDemo.mount() controls), and each frame is shot 1.1 s after
   the seek so CSS transitions settle. Prints page errors, or "no errors".

   Needs Playwright: npm i -D playwright (or point PLAYWRIGHT at an install).
```

> In Maverloom: this is the header of the upstream shoot script, kept as the description of the method: Playwright, device scale 2, seek then wait 1.1 s so transitions settle, print page errors.

*Source: html-demo (MengTo/Skills)*
