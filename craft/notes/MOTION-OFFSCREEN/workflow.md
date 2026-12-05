---
tags: [craft, motion-offscreen]
summary: "inspect, baseline, patch, verify, check, report"
---
Up: [[craft/MOTION-OFFSCREEN]]

## Workflow

1. Inspect repo context.
   - Read `AGENTS.md` or local instructions.
   - Find page components, animation hooks, CSS keyframes, `requestAnimationFrame`, `setInterval`, `setTimeout`, canvas/WebGL/physics components, media elements, GSAP timelines/tweens, and existing visibility utilities.
   - Search effect cleanup for event listeners, observers, RAF loops, intervals, timers, external scripts, media streams, WebGL textures/materials/geometries/renderers, and async work that can complete after unmount.

2. Capture a baseline in the browser.
   - Open the exact route the user named.
   - Profile at top, mid-page, footer/lower content, and one mobile viewport when layout could differ.
   - Count CSS animations by computed `animationName`, `animationPlayState`, and visibility. Include `::before` and `::after`.
   - Inspect canvases/WebGL elements separately; CSS profiling does not prove RAF loops have stopped.
   - Record which animation names are running offscreen and the DOM owners responsible.
   - For memory/leak asks, also record element/canvas/image/iframe counts, exposed JS heap metrics when available, an idle sample after 10-30 seconds, and a short route-cycle sample. If heap APIs return `null` or the Browser sandbox blocks monkey-patching, say so and rely on stable observable counts plus source audit.
   - Keep stress tests bounded. A Browser tab crash during profiling is evidence of overload, but do not over-attribute the cause unless reproduced by a minimal test.

3. Patch the smallest owner that controls the motion.
   - Prefer an existing page reveal/visibility hook if the app has one.
   - Otherwise add an `IntersectionObserver` that toggles a stable class such as `is-offscreen` on sections and animated child elements.
   - Pause CSS animations with targeted rules:

```css
main > section.is-offscreen .expensive-animation,
.expensive-animation.is-offscreen {
  animation-play-state: paused !important;
}
```

   - For repeated cards or placeholders, observe the card shell and the animated descendants, not the whole document.
   - For marquee/ticker tracks, pause the track when its section is offscreen.
   - For skeleton loaders and pseudo-element glimmers, include `::before` and `::after` pause selectors where needed.
   - For canvas/WebGL/physics loops, gate the RAF loop directly:
     - Start when the canvas/container intersects.
     - Cancel `requestAnimationFrame` when offscreen.
     - Resume on re-entry.
     - Disconnect observers and cancel frames on cleanup.
     - Add a non-visual debug marker such as `data-animation-active` when it helps browser verification.
   - Respect `prefers-reduced-motion` if the component already does, and avoid introducing React render loops for scroll/animation state.
   - For leak hardening:
     - Clear every timeout/interval created by the effect.
     - Cancel RAF before unmount and before restarting a loop.
     - Disconnect `IntersectionObserver`, `ResizeObserver`, `MutationObserver`, and custom subscriptions.
     - Remove global/window/document listeners with the same handler reference.
     - Dispose Three/WebGL textures, materials, geometries, renderers, and remove renderer DOM nodes.
     - Kill GSAP tweens/timelines for DOM nodes and mutable objects such as shader uniforms.
     - Stop media streams and pause detached video/audio sources.
     - Guard async loaders with an `isDisposed` flag and dispose loaded resources if they resolve after unmount.
     - In React cleanup, capture `ref.current` values inside the effect before returning cleanup if lint warns the ref may change.
     - Cap physics or simulation frame deltas after visibility pauses so delayed frames do not run oversized updates.

4. Verify behavior, not just builds.
   - Reload the route and rerun the same top/mid/footer/mobile profiles.
   - Target result: `offscreenRunningCount: 0` for the page sections under test.
   - Confirm visible animations still run or resume when scrolled into view.
   - Confirm RAF/canvas loops report inactive offscreen and active in view, or otherwise prove cancellation from source/runtime state.
   - For leak audits, compare before/after route cycles and idle samples. DOM/canvas/image counts should return to the same baseline after repeated navigation, allowing for small expected async content changes.
   - Exercise a normal page interaction such as search/filter/navigation so the observer does not break dynamic content.
   - Check fresh-tab console warnings/errors.

5. Run local checks.
   - Use the repo's normal gates. For React/Vite apps this is often:

```bash
git diff --check
npm run lint
npm run build
```

   - Mention known non-fatal warnings separately from failures.

6. Report with evidence.
   - Lead with findings: what was still running, what looked leak-prone, and what could not be measured.
   - Separate source-audit risks from live Browser measurements.
   - Include the exact sampled route(s), offscreen animation counts, DOM/canvas count stability, route-cycle result, and local checks.
   - State limitations plainly, especially unavailable heap counters or blocked Browser instrumentation.

> In Maverloom: "the Browser" is the source's browser tool; use the pipeline's own for the measurements. The source's commit step is left out; commits are the owner's call.

*Source: optimize-web-animations (MengTo/Skills)*
