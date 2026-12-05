---
tags: [craft, scrollcraft-feel]
summary: "making the visitor a participant instead of a viewer; using scroll length and silence as feeling"
---
Up: [[craft/SCROLLCRAFT-FEEL]]

## Being in it, and pacing as emotion

### 4. Being in it, not watching it

A film plays whether you are there or not. The difference between a viewer and a
participant is whether the page acknowledges that somebody specific is here: how
fast they are moving, where their pointer is, whether they stopped.

Concrete techniques, in this skill's vocabulary:

- **Pointer parallax that moves the world, not a card.** `data-sc-spotlight`
  publishes `--sc-mx` / `--sc-my`. Drive a background layer's transform off them
  instead of a highlight, and the environment shifts as the visitor moves,
  slightly, the way a real space does when you lean.
- **Dwell-triggered detail.** Hold still on an act and something further arrives:
  a caption, a second line, a small annotation. Reward for stopping. Read
  `--sc-p` staying constant across a few frames, in the page's own JS, and reveal
  something that was never needed for comprehension.
- **Scroll velocity shaping intensity.** Fast scrolling raises grain, blur,
  chromatic offset, ground saturation. Slow scrolling settles it. The page feels
  like it is being driven rather than played back, and it costs one derived
  custom property.
- **The page addressing "you" at one moment that lands.** Not throughout, which
  is just copywriting. One line, at the emotional turn, in second person, when
  the visitor is already implicated. It works because it is the only time.
- **A trace of where they have been.** Anything that accumulates as they travel,
  so arriving at the end means having a record rather than reaching a footer.

**Embodiment is seasoning. One or two per page.** A page that reacts to
everything feels haunted, not alive: the visitor stops reading and starts
poking, which is the opposite of what any of this is for. Pick the one that
serves the peak and leave the rest.

Everything here is gated to `(hover: hover) and (pointer: fine)` and off under
reduced motion, same as the pointer devices. A technique that only exists on
desktop cannot be the thing that carries the page's meaning.

---

### 5. Pacing as emotion

Scroll distance is emotional time. It is the only clock this medium has, and it
is fully under your control, which makes it the cheapest emotional instrument in
the kit and the one most often left at default.

| Pacing | Reads as | Built with |
|---|---|---|
| Short acts, hard cuts | Adrenaline, pulse, impatience | Acts under 1.4vh, no `pin`, `dwell` at 0 |
| A long pin | Held breath, pressure, attention | `data-sc-span` 3+, overlapping cues, one idea |
| An empty viewport before a reveal | Silence before the drop | A ground-only act, no cue until the next one |
| A slow settle mid-act | The shot landing | `data-sc-dwell` 0.35 to 0.6 with the cue peak on the settle |
| A fast cue with a long plateau | Confidence, arrival | `data-sc-cue="0.1 0.9 0.08 0.4"` |
| A slow ramp in | Hesitation, dawning | Long `rampIn`, and use it once, because it is close to feeling broken |

Three rules follow.

**A continuous world is the exception to pacing variety.** Everything in this
section is about a page of acts, where varying the length is how you vary the
feeling. A worldflight is one camera move, and a camera that changes speed
between legs reads as broken rather than as expressive. There, hold one pace and
let the peak carry the shape by being the single long leg. See SCROLLCRAFT-WORLDFLIGHT.md
section 7c.

**Give the peak room.** The peak act should have the largest span on the page by
a visible margin. If every act is 2.2vh, the page has no shape, whatever the
curve in BRIEF.md says.

**Compress the administrative parts.** Specs, logistics, FAQ, credentials: these
are information, not experience. Flow sections at short stagger, not pinned acts
with dwell. Spending scroll on them is spending the visitor's patience on the
part they will not remember.

**Silence has to be authored, not left over.** An empty screen you meant reads
as anticipation. An empty screen you did not mean reads as a page that failed to
load, and the harness reports both as dead scroll. If you are using the empty
viewport before the peak, say so in BRIEF.md so the verification pass knows the
difference.

The total-length budget from SKILL.md still holds at 8 to 14 viewport-heights.
Pacing is how that budget is spent, not permission to spend more of it. A page
that needs 20vh to land its curve has too many acts, not too little room.

---

*Source: scroll-craft (nateherkai/scroll-craft)*
