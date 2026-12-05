---
tags: [craft, html-motion-pieces]
summary: "before the window is wired into the page"
---
Up: [[craft/HTML-MOTION-PIECES]]

## Verify

- [ ] A frozen frame (`useStepClock(steps, { start: { i, t } })`) at the same `t` looks the same on every run.
- [ ] Every step was shot every 0.5–1 s and compared side by side with the real app's references.
- [ ] Every label, menu item and number in the UI was found in the app's source or a reference.
- [ ] Reduced motion shows complete end frames, and the steps bar still works.
- [ ] It pauses off screen and in a hidden tab, and doesn't fast-forward when it comes back.
- [ ] At 390 px and 340 px there's no sideways scroll, and the window keeps its 16:10.
- [ ] Classes and keyframes use the window's prefix only (checked with grep).
- [ ] The console is clean.

> In Maverloom: also check 320px width.

*Source: html-demo (MengTo/Skills)*
