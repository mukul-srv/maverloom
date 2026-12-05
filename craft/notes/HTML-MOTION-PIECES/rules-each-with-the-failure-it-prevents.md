---
tags: [craft, html-motion-pieces]
summary: "while drawing and timing the steps"
---
Up: [[craft/HTML-MOTION-PIECES]]

## Rules, each with the failure it prevents

- **Draw from `t` alone; let CSS transitions only smooth between states.** A transition depends on the frame before it. So anything that must be exact when scrubbing, frozen or shot (progress, typed text, reveals, counters, the camera's target) comes from `t`. Transitions are fine for hovers, panel slides and the pointer's glide. The trade-off: after a scrub, those transitions settle late, by up to their own duration. Use `glide()` when the pointer must be exact too.
- **Fixed stage, one scale.** Design at 1200 × 750 (16:10, the window's view `aspect-ratio`) and scale the whole stage with `transform: scale(var(--k))` from a `ResizeObserver`, with `transform-origin: 0 0`. A responsive layout inside the window moves the pointer's targets, and the app looks different on every device.
- **Results appear the way the app shows them.** Show a working state (spinner, "Making…", shimmer, marching threads), then the result, then a settle. Fil's picture draws in from the top: `clip-path: inset(0 0 100% 0)` → `inset(0)` under a 2 px warm scan line, over a dim copy of itself (`blur(10px) brightness(0.5) saturate(0.4)`, scaled 1.08). Then it settles from `brightness(1.35) saturate(1.1)` over 0.9 s, with a glint. A result that just pops in reads as a slideshow.
- **Use real results and real words.** Show output the app actually made, saved next to the page. Don't use stand-ins or lorem. If a step needs a result you don't have, make it in the real app, and ask the owner about any cost first. Made-up results are the first thing people notice.
- **Compress time honestly.** A run of minutes plays in seconds, but the numbers stay true. Fil's hero shows 18 s for every demo second ("Made 5 things in 2:14"), and the credit balance runs down as each step finishes.
- **Play only when it can be seen.** Use an `IntersectionObserver` (threshold 0.3 for a window, 0.15 for a big hero), skip ticks while `document.hidden`, clamp `dt` to 0.25 s, and tick every 40–50 ms. Re-render only when the frame's signature changes; the hero compares `JSON.stringify(frame)`. Videos inside play and pause with visibility. Without this, a page of eight windows burns CPU off screen, and a returning tab fast-forwards through a whole step.
- **Reduced motion means designed end frames.** Under `prefers-reduced-motion: reduce`, show each step at `t = dur`, turn off every animation and transition on the stage, and keep the steps bar working (a click shows that step's end). So write every end frame as a complete, good picture on its own. A half-made frame or a blank window is the failure.
- **One prefix per window, for classes and keyframes alike.** Two windows that each define `.card` or `@keyframes in` collide, and the stylesheet loaded last restyles the other window. You only see it on the page that loads both.
- **Measure targets from the DOM in a layout effect.** Don't hard-code them. Find the pointer's aim (`[data-aim="headline"]`) and the camera's frame (the focused nodes' `offsetLeft/Top`) after layout, and divide by `--k`. Hard-coded coordinates drift the first time a font loads or a label changes.
- **Key the camera to the scene it was measured on.** In a film with several canvases, store the camera transform together with its scene index, and apply it only to that scene. Otherwise the next scene starts from the last one's transform and swoops across the stage.
- **Crossfade scenes with a lagging view.** When the scene changes, keep drawing the last frame of the old scene until its 300 ms fade-out ends, then show the new one. Key the stage by step id so each step gets a 0.45 s fade-in. Without the lag, the new scene flashes through the old scene's fade.
- **Load the real fonts inside the demo.** A page drawn inside the window (a landing page, a site) loads its own web fonts once, with a `<link id="…">` added if missing. Fallback metrics change line breaks, so the pointer's aims miss.
- **Preload the next scene's pictures** (`new Image().src = …`) while the current one plays. Otherwise the next scene starts with empty boxes on a cold cache.
- **Mark it as a picture for assistive tech.** Give the stage `role="img"` and an `aria-label` that lists the steps, and keep `pointer-events: none` and `user-select: none` on the stage. The steps bar uses real buttons with `aria-current="step"` and a visible focus ring. A screen reader should hear "Import a page: Paste a link, Open in Design, Edit with the agent", not 400 nodes of fake UI.
- **`<figure>` needs `margin: 0`.** The browser's default 40 px side margins take 80 px off a 390 px phone.

> In Maverloom: fonts are self-hosted with the project, not linked from a CDN. The stage is a picture for assistive tech, the steps bar is keyboard operable with visible focus, and controls keep 44px targets. 'Fil' is the upstream author's own product, used as the worked example.

*Source: html-demo (MengTo/Skills)*
