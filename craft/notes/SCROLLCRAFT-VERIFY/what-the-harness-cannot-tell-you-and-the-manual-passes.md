---
tags: [craft, scrollcraft-verify]
summary: "the checks a person has to do; why the phone is a different machine; shipping the diagnostic page"
---
Up: [[craft/SCROLLCRAFT-VERIFY]]

## What the harness cannot tell you, and the manual passes

### What the harness cannot tell you

Read the sheet for these. They are the ones that matter most.

- **Whether the composition is any good.** Copy landing on the busiest part of
  the frame, a subject cropped at an unfortunate point, an act whose end frame
  is a dark empty corner.
- **Whether the motion is smooth.** Contiguous frames prove the clip advances;
  they do not prove it advances evenly. Watch the contact sheet for a move that
  lurches, reverses, or stalls in the middle.
- **Whether the page means anything.** Six acts that each work and together say
  nothing is the most expensive failure available here.

---

### The manual passes

**Reduced motion.** Clips are never fetched, posters hold, copy still cues. The
page must remain comprehensible, not merely not-crash. This doubles as the
low-bandwidth check.

Comprehensible includes **reachable**: check that no content was deleted rather
than merely stilled. A `pan` rail is the case that bites, because zeroing its
transform parks it on its first screenful. The engine now hands the stage back
as a native scroll region, so confirm on the sheet that the rail shows real
content and that items past the fold can still be got to. Nothing in the harness
reports this; it reads as a page behaving correctly.

**Credit accounting.** `kie.mjs probe` reports a balance, not a delta, so a
build's spend is a before-and-after subtraction. That subtraction is only valid
if nothing else is generating against the same key. When builds run in parallel,
or when a settlement lands late, the deltas overlap and each build will claim
some of another's spend (three parallel builds each read the same 7597 → 7067 and
each reported 530). Either serialise generation, or cost the build from the
per-call model prices in SCROLLCRAFT-ASSETS.md against the calls you actually
made, and treat the probe delta as a ceiling.

**And the per-call sum overstates real spend in the other direction.** Two
reconciliations against the account ledger, each with no other consumer, put
actual debits at roughly **0.4x** the documented unit rates: a fleet whose
per-call sums came to ~1447 credits was debited 530, and a three-build run whose
per-call sums came to 2252 was debited 856. Both land near the same ratio. So a
build report should say what the per-call sum is *and* that it is a planning
ceiling rather than the amount billed. Reporting the sum as the cost is the
honest default, because it never under-claims; reporting it as *measured* spend
is wrong. Neither number is the other's substitute: the probe delta bounds a
parallel run from above, the per-call sum bounds a serial one from above, and
only a ledger read with a single consumer settles it.

**Mobile.** Pinned stages use `100svh` so the URL bar does not cause a jump.
Copy reflows and does not collide with the fixed bar. Confirm the phone encodes
actually load. Check the portrait crop of every clip: a 16:9 move composed
around left-hand negative space loses exactly that space at 9:16
(see SCROLLCRAFT-ASSETS.md). Mobile is a first-class target, not a check at
the end: the phone clips are cut portrait, the lerp is retuned for touch, tap
targets are grown, and every one of those is authored, not inherited.

#### The phone is a different machine

Headless Chrome on the build box cannot reproduce an iPhone's video decoder,
its autoplay policy, Low Power Mode, or touch scrolling. On one build every
probe reported the hero clip scrubbing perfectly for **four consecutive
rounds while the real phone showed a frozen frame**. A green harness run says
the page is correct where the harness runs. It says nothing about iOS video.

What iOS does to a scrub clip, and what the engine now handles for you:

- iOS will not *paint* a muted video that has never been played. Seeks land,
  `seeked` fires, and the picture stays on one frame. The decoder has to be
  primed with one `play()`/`pause()`.
- The engine primes each clip at `loadedmetadata` (a muted inline `play()`
  needs no gesture outside Low Power Mode) and retries on `touchstart`,
  `touchend`, `pointerdown`, `click` and `scroll`. `touchend` matters: the
  HTML spec's activation-triggering events include `touchend` but **not**
  `touchstart`, so a Low Power Mode phone that rejects the touchstart attempt
  gets a valid one when the finger lifts.
- A prime must be re-attemptable per clip. A one-shot prime on first touch
  loses a race: the reader touches to scroll within the first second, while
  the hero's megabytes are still downloading, and the shot is spent on a
  sourceless element. The tell is exactly "the first clip is frozen and every
  later one works".
- iOS may leave a `play()` promise pending forever, and may leave `seeking`
  true forever. Both were permanent silent freezes; the engine now releases
  the priming flag on a timer and re-issues any seek stuck past 700ms. The
  reveal also fires on a 2.5s timeout, never only on `seeked`.

Do not re-implement any of that in page JS, and do not strip it when copying
the engine. If a phone still shows a frozen clip, the cause is past what this
machine can measure, which is what the next section is for.

#### Ship the diagnostic with the site

You get one question per round with a real device, so make the round count.
`runtime/scroll-craft/references/device-diag.html` is a standalone page that scrubs the suspect
clip two ways (blob URL, exactly as the engine loads it, and direct file src)
beside a known-good clip, prints a MOVING / FROZEN verdict over each pane,
and reports prime results, seek counts and distinct painted frames. Edit its
`TESTS` array to point at the build's own clips, deploy it next to the site,
and one screenshot from the phone isolates the layer: blob loading, the file,
the device's decode policy, or the engine's lifecycle. Deploy it **with** the
first mobile fix, not after the fourth.

#### Ask what differs before asking what's broken

The debugging lesson that cost three wasted rounds: "desktop works, the phone
does not" reads as a platform difference and invites platform theories
(codecs, keyframes, resolution). **"One clip works and another does not, on
the same device"** cannot be a platform difference. Before theorising, write
down every way the working case differs from the broken one; the bug lives in
that list. On the build above the list had one entry: the hero is first, so
it loads while the first touch is being spent.

**Keyboard.** Tab through. Focus order matches visual order, the focus ring is
visible against every ground it crosses, and nothing reachable is parked at
opacity 0. Cues set `pointer-events: none` when faded, but a focusable element
inside a faded cue is still a trap.

The engine helps here but does not finish the job, and the gap is specific:

- **It handles the ordinary case.** On `focusin`, if the focused element is
  inside a `[data-sc-act]` and its own cue computes under 0.85, the engine
  scrolls it to the centre of the viewport with `behavior: 'instant'`
  (`smooth` would animate a multi-screen glide with focus off screen the whole
  way). On a `flow` act, centring the element also opens its cue, because the
  element's viewport position and the act's progress move together.
- **It does not fix a pinned act, and cannot with this approach.** A pinned
  stage is `position: sticky`, so the control holds *one* viewport position for
  the entire act. Centring it is then only achievable by scrolling backwards out
  of the act, which parks progress at 0 and leaves the cue dark. Measured: a CTA
  cued at 0.75 on a 3vh pinned act sits at viewport y=70 from progress 0 to
  0.875; `scrollIntoView({block:'center'})` from inside the act lands *before*
  the act's top, at progress 0, cue opacity 0. The control is on screen and
  still invisible.

**On a pinned act, park the act at the progress where the focused element's own
cue is open.** That is page-local work, because only the page knows which cue
belongs to which control, and because act progress runs through `dwell()` when
the act has any, so the scroll target is not a straight inverse of the cue
window. The descent build does exactly this. If a pinned act carries a focusable
control, write that handler and assert it; do not assume the engine covered you.

**Fresh eyes.** Look again later. Timing you tuned for twenty minutes reads
differently when you have forgotten what it is supposed to do.

---

> In Maverloom: the real phone is also reached with `node scripts/device-check.mjs <folder>` (QR code and a frame-time report). Until a device has reported, the handover says the page was not run on one.

*Source: scroll-craft (nateherkai/scroll-craft)*
