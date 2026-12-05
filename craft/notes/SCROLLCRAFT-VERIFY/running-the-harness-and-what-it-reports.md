---
tags: [craft, scrollcraft-verify]
summary: "capturing every act at six positions at desktop, phone and reduced motion; reading dead scroll, cue opacity and measured contrast; the scrim rule"
---
Up: [[craft/SCROLLCRAFT-VERIFY]]

## Running the harness, and what it reports

For the approved collection’s functional, fallback, and deployment acceptance
procedure, also read SCROLLCRAFT-STANDARD.md §7. Test the final files, preserve
failed evidence, and identify the rerun that resolves each finding.

A scroll page cannot be checked by looking at it. It has no single state: every
scroll position is a different frame, and the failures live between the two you
happened to look at. So walk it mechanically.

```bash
cd <build project>
npm i playwright-core                       # once

node runtime/scroll-craft/scripts/serve.mjs --root . --port 4500 &
node runtime/scroll-craft/scripts/shoot.mjs --url http://localhost:4500 --out lab/shots
node runtime/scroll-craft/scripts/shoot.mjs --url http://localhost:4500 --out lab/mobile --width 390 --height 844
node runtime/scroll-craft/scripts/shoot.mjs --url http://localhost:4500 --out lab/reduced --reduced-motion
```

Then **read `sheet.png`**. The whole point of shooting contiguously is looking
at the frames side by side; a folder of PNGs does not get looked at that way.

Two setup facts that will otherwise waste a pass:

- **Serve it.** `file://` blocks the Blob fetch the engine uses for clips, so
  the page silently falls back to posters and proves nothing.
- **Real Chrome, not bundled Chromium.** Chromium ships without an h264
  decoder, so every clip fails to paint and the run "passes" against posters.
  `shoot.mjs` already resolves installed Chrome; override with
  `SCROLLCRAFT_CHROME`.

---

### What the harness reports

It samples **within each act** (default 6 positions per act) rather than
uniformly down the document. Uniform sampling moves every position whenever you
change any section's height, so findings appear and vanish with unrelated edits.

**DEAD SCROLL**: consecutive positions where nothing changed: no cue moved, no
clip time advanced, no rail travelled, no wipe progressed, no stage shifted.
Real dead scroll means the reader is turning the wheel and being given nothing.
Fix by shortening the act's span or adding a cue.

**Bespoke fixed stages must report their visible state.** A split stage, live
canvas, or other page-local system can use ordinary `flow` acts only as scroll
markers while every visible change happens on a fixed layer outside the engine.
The harness cannot infer that layer's semantics. Put `data-sc-verify-state` on
the fixed stage and update its value to a compact signature of the values that
actually paint: divider position, scene opacity, canvas phase, custom film
time, or similar. The detector then checks those flow spans too.

Do not publish raw scroll progress just to make the check green. If progress is
changing while the composition is not, that is the exact failure this path is
meant to catch. Round and publish the rendered values. For an intentional
resolved hold, set `data-sc-verify-hold="true"` only while the hold is active.
Reduced-motion fixed stages may use the same attribute for deliberately stable
frames, which still require manual contact-sheet review.

**FROZEN CLIP**: a scrub stage is on screen, the reader is scrolling, and the
clip's playhead is not moving. Dead scroll cannot see this, because the stage
itself *is* moving: a still photograph is sliding up the page, which is the
worst-looking failure this kit can produce and the one that most reliably makes
a page feel broken.

The harness samples each scrub act's **entry and exit slides**, not only its
pinned travel. That gap is why this went undetected for four builds: a pinned
act's samples were taken at `top + (h - vh) * p`, which never visits the viewport
of scroll on either side where the stage is visible and the clip is parked. A
hold on the first or last frame is always reported. A hold in the middle is only
reported once it outlasts any plausible `data-sc-dwell` settle, since that settle
is a deliberate effect. The check is skipped under reduced motion, where no clip
is ever fetched on purpose.

The fix is almost never per-page: the engine maps clip time across the stage's
whole visible life by default. A page that reports this has usually opted out
with `data-sc-clip-map="travel"`, or is running an engine copy from before that
default existed. See SCROLLCRAFT-DEVICES.md §1.

**CUES THAT NEVER PEAK**: an element that never reaches full opacity anywhere.
Usually a cue window too narrow for its act, or ramps that eat the whole window.
Widen the window or set explicit ramps. A kinetic heading is read through its
line units, not through the element: the engine forces the element itself to
opacity 1 and carries the real value on `.sc-split__i`, so reading the element
reports every kinetic headline as fully present even on frames where every line
is at 0.

**CONTRAST**: measured on the **composited page**, not on the source video. The
harness hides the text, re-shoots the same frame, and samples the real
background under each line, so scrims, gradients and blends are all included.
Elements with their own opaque background are graded against that fill instead.

Three things it gets right that a hand-rolled version usually does not:

- **The direction is picked per line.** Light type on a dark page fails on the
  brightest patch under it; dark type on a light page fails on the *darkest*
  one, and grading that against the brightest patch is the most lenient reading
  available, so a high-key page can report clean over text that is failing. The
  harness compares the ink to the mean background and grades against whichever
  extreme is on the ink's own side.
- **The sampled rect is clamped to the viewport.** The part of a pinned act's
  copy that has scrolled above the fold is not on screen, so what sits in those
  pixels is not behind anything the reader can see.
- **Fixed chrome is hidden with the text.** A fixed bar paints in *front* of
  what scrolls under it, so its own mark is not the background behind a headline
  passing beneath it.

This is the check no static audit can do: the frame under a headline changes as
the clip scrubs, so text can clear 4.5:1 against the poster and fail badly three
hundred pixels later.

#### The scrim has to be a SIBLING of the copy, never a child

The pass hides `[data-sc-cue],[data-sc-cue] *,[data-sc-copy],[data-sc-copy] *`
before photographing the frame underneath a line. `visibility: hidden` hides an
element's pseudo-elements too, so a scrim written as `.mycopy::before` is hidden
along with the text it exists to protect, and the pass grades the line against
the raw film every time.

The tell is unmistakable once you know it: **you strengthen the scrim and the
reported numbers do not move at all.** Not "improve slightly", not "move by a
tenth": byte-identical, because the thing you changed was never in the
measurement. If a contrast number is unchanged to two decimals after a real
change, stop tuning and check what is actually being composited.

A very high mean against a very low worst (`1.21:1 (mean 12.83)`) is the same
finding seen from the other side: the type is fine almost everywhere and there
is a bright patch under it that nothing is covering.

Two shapes that work:

- `.sc-world__scrim` in the copy layer, which is what SCROLLCRAFT-WORLDFLIGHT.md ships and
  which survives the hide because it carries no `data-sc-copy`.
- One plate per block, mounted as a sibling and driven from the page's own JS.
  `orrery` sizes each plate off its block's untransformed box (set
  `transform:'none'`, read the rect, put it back, so the engine's ±2vh copy
  drift does not skew the measurement) and each frame copies the block's own
  inline opacity onto its plate, so the plate tracks the engine's window with no
  duplicated window maths.

#### Known limitations of the contrast pass

Real, and worth knowing before you trust a green run:

- **Cues are keyed by their text.** Two cues that share a string, which
  SCROLLCRAFT-TASTE.md's "one label per intent" rule actively encourages, are collapsed into
  one row, and the reported worst frame is the worse of the two.
- **Lines under 0.85 opacity are skipped.** A headline parked at 0.6 over a
  bright frame is never graded, so "contrast clean" can still hide a legibility
  problem. Look at the sheet for anything that reads washed out.

  **Author the fade-outs to land between sample positions.** The harness samples
  a fixed number of positions per act, so a ramp-out that happens to straddle one
  puts a half-faded headline on the sheet: graded by nobody, and read by eye as
  ghost type over the frame. **Fix the ramp, not the sampling.** Shorten
  `rampOut` so the cue is at full opacity at one sample and gone by the next,
  rather than sitting at 0.5 on the sample in between. Widening the sample count
  only finds more half-faded frames; it does not make the page look better,
  because a real reader stopping on that pixel sees exactly what the sheet
  shows. A cue caught mid-fade over a bright frame is a real defect, not a
  sampling artefact.
- **The floor is not size-aware.** It reports below 3:1 as a failure and 3:1 to
  4.5:1 as thin. WCAG allows 3:1 for large text, so a display headline in the
  thin band is usually fine and a 16px caption in it is not.
- **Acts with no `[data-sc-cue]` elements are not graded at all.** Copy on plain
  canvas is a static case, but it is unmeasured.
- **Ordinary `flow` acts are excluded from dead-scroll checks.** Static flow is
  normally correct. A bespoke fixed experience built over flow markers must use
  `data-sc-verify-state`, or the harness will skip its visible timeline and can
  report a dead opening as healthy.
- **A `pan` act whose rail does not overflow is reported as healthy.** The
  `pigment` build ran a rail measuring 1368px inside a 1440px viewport, so it
  travelled zero for its entire 2.1vh span, and every pass printed `no dead
  scroll detected`. Measure `rail.scrollWidth - innerWidth` yourself; a green run
  does not cover it. See SCROLLCRAFT-DEVICES.md §3.

**Console errors and failed requests**: a 404 on a clip degrades to a poster
silently, which looks fine and is not.

---

*Source: scroll-craft (nateherkai/scroll-craft)*
