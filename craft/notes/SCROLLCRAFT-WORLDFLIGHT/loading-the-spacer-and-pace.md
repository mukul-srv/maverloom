---
tags: [craft, scrollcraft-worldflight]
summary: "loading the legs, sizing the scroll spacer once, and choosing one speed"
---
Up: [[craft/SCROLLCRAFT-WORLDFLIGHT]]

## Loading, the spacer and pace

### 7. Loading

A leg is fetched only while the reader is within **±1.6vh** of it. Loading the
whole flight up front is tens of megabytes before the first frame paints;
loading on arrival means arriving at a poster.

Until a leg's first real frame has painted, its poster carries the move with a
push-in (`scale(1.03 + local × 0.14)`). A still that sits perfectly still while
the page scrolls announces itself as a placeholder; a slow push reads as the
camera already flying.

Under reduced motion **no clip is ever fetched**. The posters are the film, they
cross-dissolve through exactly the same seams at exactly the same scroll
positions, the same copy windows open and close, and every transform is dropped.
The whole story still reads.

---

### 7b. The spacer is sized once, at mount

`layout()` writes the spacer height as `(total + 1) * innerHeight`. If
`innerHeight` reports 0 at that moment the spacer is set to **0px**, the page
has no scroll track, and the flight never advances.

It fails silently and it looks like success. The engine mounted, every leg
registered, the clips fetched and decoded, `sc-has-clip` is on the segments, and
there is nothing in the console. The page is simply a still image that cannot be
scrolled. Embedded preview panes and some early loads do exactly this.

Do not fix it in the engine. One resize makes it re-measure correctly, so send
one from the page once the window and the fonts have settled:

```js
function relayout() { dispatchEvent(new Event('resize')); }
addEventListener('load', relayout);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
```

The `fonts.ready` half earns its place independently: a webfont swapping in
changes the measured height of every copy block, and anything the page sized
against those blocks (a scrim plate, a rail) is wrong until it re-measures.

Check it with one line, and check it before blaming anything else:

```js
document.documentElement.scrollHeight   // must be ~(sum of weights + 1) * innerHeight
```

### 7c. Pace: one speed, and slower than you think

Two separate faults get described as "it doesn't feel smooth", and only one of
them is smoothing.

**Inconsistent pace is the worse one.** Leg weight divided by clip length is how
fast the world moves under the reader's hand. If that number varies from leg to
leg, the world surges and drags for no reason the reader can see, and it reads
as a fault in the page rather than as pacing. Give every leg with the same clip
length the **same weight**, and give a longer clip a proportional one. On
`orrery` that number varied by 36% across ten legs on the first cut, and the
owner's word for it was "not smooth". Evened to a 6% spread, the same footage
reads as one continuous move.

```
rate = weight / clip_seconds        // hold this within a few percent everywhere
```

**Then slow it down.** The instinct is to spend as little scroll as possible. A
fly-through wants the opposite: the reader is steering a camera, and a camera
that answers too eagerly feels twitchy. **0.21 to 0.22vh per second of film is a
good floor for a world you fly through.** 0.14 to 0.19, which is what the per-8s
line yields, is noticeably fast.

That line is a **dead-scroll guardrail, not a taste ceiling.** Exceeding it is
fine and often correct; exceeding it without checking is not. The harness
defines dead scroll mechanically and will tell you. At 0.216vh/s a 0.12vh sample
gap still advances the clip by half a second, nowhere near dead.

**Damp the playhead and widen the joins.** `data-sc-lerp` defaults to 0.18;
**0.12 is the better default for a worldflight**, because a flight has more legs
mounted and more seams than an act page, and the extra damping is what actually
removes wheel-event judder. Widen `data-sc-seam` from 0.12 to ~0.16 for the same
reason: a longer crossfade band gives each join more room to disappear in.

Changing weights moves every leg boundary, so **every `data-sc-window` has to be
recomputed** against the new track and then re-checked on screen. A copy window
is tuned to a frame of film, not to a number.

*Source: scroll-craft (nateherkai/scroll-craft)*
