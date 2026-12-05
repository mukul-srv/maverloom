---
tags: [craft, scrollcraft-devices]
summary: "choosing devices for a score; building an act where the wheel scrubs a video, including clip time against cue time and the lerped playhead"
---
Up: [[craft/SCROLLCRAFT-DEVICES]]

## The kit, and scrub

Nine ways for scroll to change the page. Each one is a different answer to "what
does the visitor's hand actually do here."

Pick per beat, never per page. The variety law from SKILL.md Step 2 applies:
four or more families, never the same one twice in a row.

Every act publishes `--sc-p` (0 to 1) on its own element, so anything you want
to drive that the kit does not cover, you can drive from CSS with `calc()`
against that variable. Reach for that before asking for a new device.

---

### 1. `scrub`: the wheel is a scrubber

The anchor device. A pre-rendered camera move plays under the reader's hand,
one frame per notch. This is the thing people screenshot and send to each other,
so spend it on the open.

```html
<section data-sc-act="scrub" data-sc-span="2.6" data-sc-dwell="0.35"
         data-sc-drift="#0A0806">
  <div data-sc-stage>
    <img class="sc-stage__poster" src="assets/01-hero.webp" alt="">
    <video data-sc-scrub data-sc-src="assets/01.mp4"
           data-sc-src-mobile="assets/01-m.mp4" playsinline muted></video>
    <div class="sc-scrim"></div>

    <div class="sc-copy sc-copy--lead" data-sc-cue="0.08 0.62 0.34">
      <h1 class="sc-display sc-display--xl" data-sc-kinetic="lines">
        Your morning shouldn't need two drinks.
      </h1>
    </div>
  </div>
</section>
```

- `data-sc-span` is the act's scroll length in viewport-heights. 2.2 to 3.0 for
  a hero. Below 1.8 the clip flies past; above 3.5 the reader starts wondering
  whether the page is broken.
- `data-sc-dwell` (0 to 0.6) remaps time so the camera settles mid-act, exactly
  where the copy peaks, and moves quicker at the edges. It is the difference
  between a clip that plays and a shot that lands. Keep it at or below 0.6.
- `data-sc-src` (not `src`) is deliberate: the engine fetches the clip as a Blob
  so it seeks without needing HTTP range support, and skips the fetch entirely
  under reduced motion.
- The poster is a live frame-holder. It stays up until a real video frame has
  painted, because iOS keeps a seeked-but-never-played muted video blank and
  hiding the poster on metadata alone flashes an empty stage.

**At most two scrub acts per page.** The third one is no longer a surprise, and
it is the heaviest thing on the page.

#### Clip time is not cue time

The single most damaging bug this device has, and it is invisible in every
screenshot taken one at a time.

A pinned stage is on screen for **one viewport before** its pinned travel begins,
sliding up into view, and **one viewport after** it ends, sliding off the top.
The act's progress `p` is 0 through the whole entry and 1 through the whole exit.
So a clip driven by `p` sits frozen on its first frame while it slides in, and
frozen on its last frame while it slides out. The reader has been scrubbing a
film with their hand, the film stops, and then the whole page slides a still
photograph past them. It reads as the site breaking, and it is the fastest way to
make an expensive page feel cheap.

The engine therefore maps the clip across the stage's **entire visible life**, not
across its pinned travel, and this is the **default**. Both ends are clamped to
scroll that actually exists, so a hero at the top of the document still starts on
frame one and an act near the bottom still reaches its last frame. Cues keep
using `p`, because cues belong to the pin.

**Pair it with `data-sc-dwell`.** Dwell moves quickly at the edges and settles in
the middle, which is exactly the shape this mapping wants: the fast motion lands
on the two slides, and the settle lands inside the pin where the copy is. The two
were built for each other.

`data-sc-clip-map="travel"` restores the old pinned-travel mapping. There is
almost no reason to reach for it, and reaching for it reintroduces the freeze.

The harness checks this now (see SCROLLCRAFT-VERIFY.md), so a frozen clip fails
verification instead of shipping. Do not rely on noticing it by eye: every
individual frame of a frozen clip looks completely correct.

#### The playhead is lerped

Scroll never writes `currentTime`. It writes a target, and a standalone rAF loop
walks the clip toward that target at a fixed fraction per frame. Wheel events do
not arrive at a constant rate, so a 1:1 write reproduces every gap in them and
the clip reads as a stutter rather than a glide. Three mechanisms, all on by
default:

- **Lerp 0.18 per frame.** `data-sc-lerp` overrides it, on the mount root for the
  whole page or on one `<video>`. Clamped to 0.02 to 1, and never read as 0, since
  a 0 lerp is a playhead that never moves. Reach for it only when a page's clips
  are short enough that 0.18 visibly lags the hand. Under reduced motion the
  rate is 1.0, which is no smoothing at all.
- **Deadband** of 8ms desktop, 20ms mobile. A write smaller than that costs a
  seek and shows nothing; on a phone it costs more than it shows.
- **Seek coalescing.** No seek is queued while the decoder is still resolving the
  last one. A fast flick otherwise piles seeks up and freezes the clip.

An offscreen clip that has already reached its target stops being touched at all.

This applies to every scrub clip on the page, act or worldflight. It is also why
`shoot.mjs` waits for the playhead to arrive before each shot: a frame captured
mid-lerp is a frame the page never actually holds.

---

*Source: scroll-craft (nateherkai/scroll-craft)*
