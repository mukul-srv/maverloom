---
tags: [craft, scrollcraft-worldflight]
summary: "placing text over the flight, the navigation rail, and making clips that join"
---
Up: [[craft/SCROLLCRAFT-WORLDFLIGHT]]

## Copy, the route rail and the seam law for assets

### 4. The copy contract

Copy lives in one fixed layer above the stage. Each block declares a window
against the **whole track**, not against a leg.

- `data-sc-window="hero"`: present from the first pixel, fades out by 0.62 of
  the first leg. A hero that fades IN has to fade in over an empty first screen,
  which is the one moment on the page with nothing else to look at.
- `data-sc-window="finale"`: fades in from 0.4 of the last leg and holds to the
  end.
- `data-sc-window="0.38 0.66"`: a plateau window across those track fractions:
  ramps in over the first 30%, holds at full opacity, ramps out over the last
  30%. Add a third and fourth number to set the ramps yourself. The plateau is
  not decoration: a pure triangle touches opacity 1 for one instant, so the
  reader has to stop on exactly the right pixel to see the line at full strength
  and every heading reads slightly faded.

**The only transform on the copy side is `translateY`, and it is capped at 4vh
across the whole window** (from +2vh to -2vh). Anything larger stops reading as
a layer over a moving world and starts reading as a second page scrolling at a
different speed, which is the cheapness this mode replaces. Pointer events are
handed back to a block only above opacity 0.5.

`.sc-world__scrim` is provided for a scrim div on the copy side. Shape it to
where the copy actually sits. The stock `.sc-scrim--band` tops out at 58% of the
frame, and footage that stays bright past that will fail the contrast pass even
though the page looks fine.

---

### 5. The route rail

The engine publishes the current leg index as `--sc-seg` and its local progress
as `--sc-segp`, on the mode root and on `:root`, and fires a `sc:waypoint`
CustomEvent (bubbling, `detail: { index, count, label, el, progress }`) whenever
the leg changes.

It renders no rail. A gauge, a map, a depth readout, a leg counter and a set of
chapter dots are all the same two numbers, and a runtime that ships one of them
ships it to every page that uses this mode. Build the rail in the page:

```js
addEventListener('sc:waypoint', (e) => {
  document.querySelectorAll('.rail__leg').forEach((el) => {
    el.setAttribute('aria-current', String(+el.dataset.leg === e.detail.index));
  });
});
```

---

### 6. The seam law for assets

A worldflight is only as good as the joins between its clips. Two architectures
work; nothing else does.

**Architecture A (preferred): chain on start images only.** Each leg is
generated from a start image and left to end wherever it ends. The next leg's
start image is a frame pulled from the previous leg's **encoded** mp4. Never
force an end-image wide shot: an image-to-image model asked to hit both ends
resolves the conflict by pulling the camera back, and every leg ends up as the
same wide establishing shot.

**Architecture B: connector legs.** Where two existing clips have to meet, cut a
short connector whose start frame comes from the previous leg and whose end
frame is the next leg's actual first frame.

Extract from the ENCODED mp4, not the source render. The encode changes the
pixels, and a poster or a chain frame taken from the pre-encode master does not
match the frame the browser will actually decode:

```bash
# last frame of the previous leg, as the next leg's start image
ffmpeg -sseof -0.15 -i legN.mp4 -frames:v 1 -q:v 2 chainN.png
# first frame of a leg, for its poster
ffmpeg -i legN.mp4 -frames:v 1 -q:v 3 pN.webp
```

#### Encoding

Same rules as any scrub clip, and they matter more here because a worldflight
has more of them mounted at once.

- **GOP 8 desktop, GOP 4 mobile.** Scrubbing is random access; a long GOP means
  every seek decodes a run of frames and the playhead lags behind the hand.
- Ship `data-sc-src-mobile` for every leg. The engine picks it on coarse
  pointers and narrow viewports.
- Posters as WebP, extracted as above.

---

> In Maverloom: kie.ai is a paid outside service. `kie.mjs` is never run without the owner's explicit approval and their own key; their own photos and footage are the first route, and a generated asset is listed in the handover.

*Source: scroll-craft (nateherkai/scroll-craft)*
