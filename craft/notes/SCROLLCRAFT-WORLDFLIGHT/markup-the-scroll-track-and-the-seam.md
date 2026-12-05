---
tags: [craft, scrollcraft-worldflight]
summary: "building the page mode: the attributes, the track, and how one leg joins the next"
---
Up: [[craft/SCROLLCRAFT-WORLDFLIGHT]]

## Markup, the scroll track and the seam

Act mode cuts the page into pinned blocks. That is the right shape for a page of
chapters and the wrong shape for one unbroken camera move, and building a
continuous world out of acts produces exactly the page an owner described as
"awful": you scroll down, the stage unsticks, a static page slides past, clean
horizontal edges travel up the screen, and then you start scrolling down again.
Every one of those defects is the same defect. A pinned act is a block in the
document, and a document made of blocks has seams.

Worldflight removes the seams by removing the blocks.

There is **one** `position: fixed` stage for the whole page. Every leg of the
flight is mounted in it at once and stays mounted. The only element in document
flow is an empty spacer. Scroll drives two things and nothing else: the film
timeline and the opacity of the overlay. Nothing travels, nothing pins, nothing
unpins, and there is no boundary anywhere for a seam to show at.

---

### 1. The markup

```html
<div data-sc-mode="worldflight" data-sc-seam="0.12">

  <div data-sc-world>
    <div data-sc-segment data-sc-w="0.95" data-sc-linger="0.3"
         data-sc-waypoint="Surface">
      <img class="sc-world__poster" src="assets/p1.webp" alt="" decoding="async">
      <video data-sc-src="assets/leg1.mp4"
             data-sc-src-mobile="assets/leg1-m.mp4"></video>
    </div>
    <div data-sc-segment data-sc-w="0.9" data-sc-linger="0.42"
         data-sc-waypoint="Thermocline">
      <img class="sc-world__poster" src="assets/p2.webp" alt="" decoding="async">
      <video data-sc-src="assets/leg2.mp4"
             data-sc-src-mobile="assets/leg2-m.mp4"></video>
    </div>
    <!-- legs in flight order, as many as the world has -->
  </div>

  <div data-sc-world-copy>
    <div class="sc-world__scrim sc-scrim sc-scrim--band"></div>
    <div class="sc-copy sc-copy--lead" data-sc-copy data-sc-window="hero"> … </div>
    <div class="sc-copy sc-copy--trail" data-sc-copy data-sc-window="0.38 0.66"> … </div>
    <div class="sc-copy sc-copy--lead" data-sc-copy data-sc-window="finale"> … </div>
  </div>

  <div data-sc-spacer aria-hidden="true"></div>
</div>
```

`ScrollCraft.mount(document)` as usual. The mode composes with nothing else on
the page: a worldflight page has no acts.

#### Attributes

| Attribute | On | Default | What it does |
|---|---|---|---|
| `data-sc-mode="worldflight"` | mode root | n/a | Turns the page into one flight. |
| `data-sc-seam` | mode root | `0.12` | Crossfade band, in viewport-heights of scroll. Clamped 0.02 to 0.4. |
| `data-sc-world` | stage | n/a | The single fixed stage. Gets `.sc-world`. |
| `data-sc-segment` | leg | n/a | One leg. Holds a poster and a clip. |
| `data-sc-w` | leg | `1.3` | Scroll this leg owns, in viewport-heights. |
| `data-sc-linger` | leg | `0` | Dwell remap for this leg only. Clamped to 0.6. |
| `data-sc-waypoint` | leg | n/a | Label published on the waypoint event. |
| `data-sc-world-copy` | copy layer | n/a | Fixed overlay. Gets `.sc-world__copy`. |
| `data-sc-copy` | copy block | n/a | A windowed block of type. |
| `data-sc-window` | copy block | n/a | `hero` \| `finale` \| `from to [in [out]]`. |
| `data-sc-spacer` | spacer | n/a | The scroll track. Engine sets its height. |
| `data-sc-lerp` | root or `<video>` | `0.18` | Playhead smoothing. See SCROLLCRAFT-DEVICES.md. |

The engine generates no DOM here, the same as in act mode. It sets the spacer's
height, and it writes opacity, visibility and z-index on the legs. Everything
else is markup you wrote.

---

### 2. The scroll track

The spacer's height is **(sum of the leg weights + 1) viewport-heights**, set in
pixels so it and the stage are measured on the same ruler (the stage is sized in
`svh`, and on a phone `vh` and `svh` are different numbers).

The `+ 1` is not padding. Without it the track ends at the exact scroll position
where the last leg reaches progress 1, so the final second of the last clip is a
place the reader can never come to rest. One extra viewport gives the last
flight room to land.

Position along the track, `t`, is measured in viewport-heights, which is the
same unit the weights are written in. Leg *i* owns `[c_i, c_i + w_i)`, and its
local progress is `(t - c_i) / w_i`, remapped through `lingerEase`.

---

### 3. The seam

Two things make a boundary between clips invisible, and both are required.

**The assets have to match at the seam** (section 6). The engine cannot fix a
mismatched cut.

**The crossfade has to be one-sided.** Over the seam band the incoming leg fades
up from 0 to 1 while the outgoing leg holds at full strength underneath it, and
the outgoing leg only drops to zero once it is completely covered. Fading both
sides at once puts the page ground through the middle of every seam, which reads
as a flash, and it is the obvious implementation. z-index favours the current
leg (120) over the rest (100 + opacity × 10).

Each side of the band is half a seam width, so each leg holds its seam frame for
about 0.06vh of scroll. Those are exactly the frames the seam law matched, so a
held frame there is invisible by construction.

Nothing ever swaps a `src`. A src swap is a black frame, and a black frame is
the cut this mode exists to remove.

---

*Source: scroll-craft (nateherkai/scroll-craft)*
