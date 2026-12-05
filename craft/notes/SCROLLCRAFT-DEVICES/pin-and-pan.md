---
tags: [craft, scrollcraft-devices]
summary: "an act where the frame holds and content advances (the cue contract), or where vertical scroll becomes lateral travel"
---
Up: [[craft/SCROLLCRAFT-DEVICES]]

## Pin and pan

### 2. `pin`: the frame holds, the content advances

The workhorse, and the cheapest premium effect there is. The stage sticks for a
few viewport-heights while copy states cross over inside it. Use it when the
beat is an argument rather than an image.

```html
<section data-sc-act="pin" data-sc-span="3" data-sc-drift="#12100E">
  <div data-sc-stage class="pf-argument">
    <p class="sc-lede" data-sc-cue="0.02 0.34">A cup of coffee. Then a shake.</p>
    <p class="sc-lede" data-sc-cue="0.30 0.66">Two things to buy, carry and wash.</p>
    <p class="sc-lede" data-sc-cue="0.62">Or one can.</p>
  </div>
</section>
```

**Minimum useful span is about 1.2.** A pinned act's travel is
`max(height - viewport, 1)`, so at a span of 1 or below that is one pixel:
progress jumps 0 to 1 between two scroll notches and every cue, reveal and
`--sc-p`-driven animation inside the act snaps instead of running. A short quiet
act is exactly when an author reaches for a small span, which is exactly when
this bites. If the beat genuinely wants less than a screen of travel, it is a
`flow` act, not a pinned one.

Cue windows overlap by design: the outgoing line is still fading while the next
arrives, so the reader never faces empty space. A gap between cues reads as a
loading failure. Overlap by roughly 15% of the act.

The last cue takes one value and holds, so the act ends on a statement rather
than fading to nothing before the next section arrives.

#### The cue contract

`data-sc-cue="from [to [rampIn [rampOut]]]"`, all in act progress (0 to 1).

| Form | Behaviour |
|---|---|
| `"0.2"` | fades in at 0.2 and **holds to the end of the act** |
| `"0.1 0.6"` | in, plateau, out. Ramps default to 30% of the window each |
| `"0 0.78 0"` | **greet**: already at full opacity when the act begins, then fades |
| `"0.1 0.9 0.15 0.4"` | fast in, long slow out |
| `"0 1 0 0"` | **greet and hold**: full at p = 0, no ramp at either end |

The plateau is the point. Without one a cue is a triangle that touches full
opacity for a single instant, so the reader has to stop on exactly the right
pixel to see the line at full strength and every heading reads slightly faded.

Rules the verification pass will catch you on:

- **A hero cue needs the greet form.** `"0 0.7"` ramps up from nothing, which
  means the landing view, the one screen every visitor sees, has no headline on
  it. Use a third value of `0`.
- **The last act's cue must hold.** Give it one value. A closing CTA on a
  two-value cue fades out before the page ends, and the final screen is empty.
- **Only the last act may hold.** This is the inverse of the rule above and it
  is the one that bites. The engine parks a cue only once its act is a viewport
  and a quarter out of range, so a one-value cue on a *middle* pinned act stays
  lit through the entire un-pin slide: the line travels a full viewport upward,
  crosses any fixed header, and overlaps the section that follows. It is
  invisible until you measure it, and it shows up as a contrast failure on a
  headline nobody meant to still be on screen. Every act except the last closes
  its final cue with a two-value window ending at 1.
- **Ground or greet.** A pinned stage becomes fully visible roughly a viewport
  *before* its own progress leaves 0, so any pinned act whose first content is a
  plain two-value cue shows an empty stage for that whole travel. Give the act
  either a ground that is already there (an image, a held frame, a colour that
  is doing work) or a first cue in the greet form. The closing act needs a
  ground, because its hold cue cannot also greet unless you use `"0 1 0 0"`.
  The rule covers *any* progress-gated content on a pinned act, not just engine
  cues: a bespoke panel that populates from scroll state has the same empty-stage
  window and needs the same ground.

---

### 3. `pan`: vertical scroll, lateral travel

Sideways movement reads as *breadth* where vertical reads as *argument*. Use it
for a range, a lineup, a timeline. Do not use it for a hierarchy: the first item
in a rail is not read as the most important one.

```html
<section data-sc-act="pan" data-sc-span="3.2">
  <div data-sc-stage>
    <div class="pf-rail" data-sc-pan="0.08">
      <article class="pf-flavour">…</article>
      <article class="pf-flavour">…</article>
      <article class="pf-flavour">…</article>
    </div>
  </div>
</section>
```

The engine measures `scrollWidth` against the viewport and travels exactly the
overflow, so the last item lands flush at the right edge. `data-sc-pan="0.08"`
adds 8% overshoot if you want a breath after the final card.

Span rule: roughly 1 viewport-height per item, plus 1. Four cards want ~5.

**Measure the overflow, do not assume it.** The engine travels exactly
`scrollWidth - viewport`, so a rail narrower than the viewport travels **zero**
and the act becomes a pinned stage holding one motionless screen for its whole
span. Three cards at `clamp(16rem, 26vw, 24rem)` measured 1368px against a
1440px viewport: overflow **-72px**, travel 0, and the reader turns the wheel
through two viewport-heights of nothing. It is width-dependent, so it can be
correct on a phone and dead on a desktop at the same time, which is exactly how
it survives review: the mobile sheet pans and the desktop sheet looks like a
still. **The harness did not catch it** and reported `no dead scroll detected`
on every pass, so this is a manual measurement, not something a green run
covers:

```js
const rail = document.querySelector(".rail");
rail.scrollWidth - innerWidth        // must be a healthy positive number
```

Aim for at least half a viewport of overflow. If three items do not reach it,
the fix is not wider cards, it is **more rail**: put the act's heading in as the
first item and a closing note as the last. Both earn their place (the heading
stops competing with fixed chrome, the note gives the rail a resolution instead
of an end), and they add the width the travel needs.

**Give the rail's items a staggered settle driven from `--sc-p`.** Lateral
travel alone reads as a slideshow on rails; items that arrive in sequence read
as a drawer being pulled. Exempt the first item, because a pan act needs its
opening content already present, and floor the opacity around 0.55 so a
not-yet-settled card reads as arriving rather than as failing to load. Gate the
whole thing to `prefers-reduced-motion: no-preference`, or the scroll-region
fallback inherits a page of half-faded items.

**Card copy is read while cropped.** Items enter and leave through the viewport
edges, so a heading is half-shown for most of its life and two half-headings
side by side can read as a third word (`TRACE` beside `EVALUATE` becoming
`RE EVALUATE`). Keep card headings to one short word or two, and expect every
line of card copy to be read partially cut off.

**Reduced motion.** The rail's transform is not decoration, it is the
navigation, so it cannot simply be zeroed the way parallax is: that parks the
act on its first screenful and makes every item past the fold unreachable. The
engine handles the floor for you, turning the stage into a native
`overflow-x: auto` scroll region with proximity snapping, so the same items stay
gettable without motion. If your rail reads better stacked or as a grid at that
point, override it in your own CSS under `prefers-reduced-motion` (the agency
reference build relays its three phases out as a grid at desktop widths).

---

> In Maverloom: every pinned act has a keyboard path and a finite length, and under reduced motion nothing is pinned or scrubbed (the floor in `pipeline/MOTION-DIRECTION.md` section 6).

*Source: scroll-craft (nateherkai/scroll-craft)*
