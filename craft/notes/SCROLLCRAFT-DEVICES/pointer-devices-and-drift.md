---
tags: [craft, scrollcraft-devices]
summary: "interaction that is not scroll, and a ground that moves with the visitor"
---
Up: [[craft/SCROLLCRAFT-DEVICES]]

## Pointer devices and drift

### 9. Pointer devices: interactivity that is not scroll

Scroll is a one-dimensional input. A page that only responds to scroll is a
film. These make it respond to the reader being *present*.

```html
<div class="pf-card" data-sc-tilt="7">…</div>
<a class="pf-cta" data-sc-magnet="0.28">Find a stockist</a>
<section data-sc-spotlight>…</section>
```

- `tilt`: 3D rotation toward the pointer. 5 to 9 degrees. Past 12 it is a toy.
- `magnet`: the element drifts toward the pointer. 0.2 to 0.35. Primary CTA
  only; a page of magnetic elements is unusable.
- `spotlight`: publishes `--sc-mx` / `--sc-my` for a light that follows the
  pointer across a surface.

**`magnet`, `parallax` and `cue` all write `transform`, so they cannot share an
element.** The magnet writes every frame in its own rAF loop, so it silently
wins and the cue's entrance rise is discarded. On a magnetic CTA, set
`data-sc-rise="0"` so the cue writes a no-op instead of losing a visible
animation to a race. A cued element that wants its own continuous transform
should drive an inner wrapper from `--sc-p` in CSS rather than stacking a second
device on the same node.

All three interpolate toward the pointer rather than tracking it directly.
Direct tracking reads as artificial because it carries no momentum. All three
are gated to `(hover: hover) and (pointer: fine)` and disabled under reduced
motion, so touch never fires a false hover.

---

### 10. `drift`: the ground moves with you

Not an act. A property of acts, and the thing that makes a page feel like one
continuous place rather than a stack of slides.

```html
<section data-sc-act="scrub" data-sc-drift="#0A0806"> …
<section data-sc-act="pin"   data-sc-drift="#161210"> …
<section data-sc-act="pan"   data-sc-drift="#0E1412"> …
```

The page ground interpolates between the values as each act takes over. Keep the
whole set inside one theme family. Drifting from near-black to cream mid-page
is not atmosphere, it is the reader wondering whether they clicked something.

Three to five stops across a page. Small steps. The effect should be invisible
frame to frame and obvious top to bottom.

**Scoping: drift belongs to the first act whose progress is strictly between 0
and 1.** That is the right pick when acts are long enough that only one is ever
part-way through, and it is wrong the moment several short acts satisfy it at
once. On a page of twelve short cuts the ground shown belongs to a section the
visitor left a screen ago, so a colour arrives late and reads as a bug rather
than as a slow lag. The advice above ("three to five stops") is written for six
long acts.

**If several acts can be part-way through at the same time, paint grounds per
section instead of drifting.** Set an opaque background on each section and let
the change land on a hard edge. That is also what a cutlist or a chaptered page
wants on its own terms: a cut is not an interpolation, and interpolating between
two chapter grounds is precisely the softness those grammars exist to refuse.
Drift is for pages that are one continuous place.

---

*Source: scroll-craft (nateherkai/scroll-craft)*
