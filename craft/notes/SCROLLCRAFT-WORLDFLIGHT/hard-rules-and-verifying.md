---
tags: [craft, scrollcraft-worldflight]
summary: "before presenting a worldflight page"
---
Up: [[craft/SCROLLCRAFT-WORLDFLIGHT]]

## Hard rules and verifying

### 8. Hard rules

| Rule | Why |
|---|---|
| **Nothing in document flow but the spacer.** | The moment a real block scrolls past the fixed stage, the page has a seam and the mode is pointless. If you want a section, you want act mode. |
| **Copy translate ≤ 4vh across a window.** | Larger reads as a second page scrolling at a different speed. |
| **The lerp is never disabled** except under reduced motion. | A 1:1 playhead reproduces every gap in the wheel event stream as a stutter. |
| **One pace for the whole flight**, and slower than feels necessary. | Weight divided by clip length must match across legs, or the world surges and drags. ~1.5vh per 8s is the dead-scroll guardrail, not the target. See section 7c. |
| **Every clip stays mounted. Never swap a `src`.** | A src swap is a black frame. |
| **Seam frames come from the encoded mp4.** | The encode changes the pixels. |
| **One accent, one scrim shape, copy anchored off the bright centre.** | Verified by the contrast pass, which grades copy blocks exactly like cues, at the worst frame each line is ever shown on. |

---

### 9. Verifying

`shoot.mjs` detects `[data-sc-mode="worldflight"]` and switches modes. It samples
across the spacer track at the same density it samples acts, plus four extra
positions across every seam, and it waits for the lerp to settle before each
shot (a screenshot taken mid-lerp is a frame the page never actually holds, and
it makes the run unrepeatable).

It reports:

- **dead scroll**, defined here as no leg advancing its `currentTime`, no
  crossfade progress, and no copy-window opacity change between two samples more
  than 0.12vh apart. Skipped under reduced motion, where each leg legitimately
  holds one still frame.
- **legs that never reach full opacity**: a weight or a seam that is wrong: the
  reader is shown a permanent dissolve and never the leg itself.
- **legs stuck on poster**: a clip that never loaded or never decoded. It passes
  every other check, because a poster looks exactly like a paused film.
- **contrast** on visible copy blocks, through the same direction-aware
  compositing path as cues.

```bash
node scripts/serve.mjs --root builds/<name> --port 45XX
node scripts/shoot.mjs --url http://localhost:45XX --out lab/<name>-shots --per-act 8
node scripts/shoot.mjs --url http://localhost:45XX --out lab/<name>-reduced --reduced-motion
```

The mechanical assertions ship with the skill as
`scripts/worldflight-assert.mjs` and run against **any** worldflight page, not a
special rig: spacer height, fixed stage, nothing in document flow, lerp
convergence and non-overshoot, seam monotonicity, the copy transform cap, and
the reduced-motion contract.

```bash
node runtime/scroll-craft/scripts/worldflight-assert.mjs --url http://localhost:45XX
```

Run it against your own build before the contact sheet. It answers "does the
mode actually hold" in a way a screenshot cannot.

> In Maverloom: under reduced motion a worldflight page is a complete static page in reading order, with no flight.

*Source: scroll-craft (nateherkai/scroll-craft)*
