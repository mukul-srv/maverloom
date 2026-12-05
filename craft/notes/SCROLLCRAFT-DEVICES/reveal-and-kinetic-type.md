---
tags: [craft, scrollcraft-devices]
summary: "a wipe that marks a change of state; display type that assembles as the visitor scrolls"
---
Up: [[craft/SCROLLCRAFT-DEVICES]]

## Reveal and kinetic type

### 4. `reveal`: a wipe is a change of state

`clip-path` eating in from an edge. It costs nothing and it reads as
transformation, which makes it right for the beat where something becomes
something else. Wrong for merely introducing an image, where a cue is enough.

```html
<figure data-sc-reveal="up" data-sc-reveal-at="0.15 0.55">
  <img src="assets/03-carry.webp" alt="…">
</figure>
```

`up` `down` `left` `right` `iris`. Reach for `iris` roughly once per page; it is
the loudest of the five and stops reading as intentional if repeated.

A wipe that runs edge to edge across a full-bleed image is a transition. A wipe
on a small element is a fidget. Use it big.

**`clip-path` is relative to the border box, not to the ink.** A reveal on type
set with `line-height` below 1 has a border box shorter than the glyphs, so the
wipe clips the ascenders off the top and the descenders off the bottom and every
figure renders as a plain bar. Display numerals and drop figures are the usual
casualties, because those are the ones set tight. Either give the reveal element
room (`line-height: 1` and padding to cover the overshoot) or put
`data-sc-reveal` on a wrapper and leave the type's own box alone. No static
audit catches this; only a rendered screenshot does.

---

### 5. `kinetic`: type that assembles

Splits a heading into lines, words or characters and staggers them across the
cue window. Lines are almost always right; words for a short punch line;
characters approximately never, because it turns reading into waiting.

```html
<h2 class="sc-display sc-display--lg" data-sc-cue="0.1 0.7" data-sc-kinetic="lines">
  Coffee that pulls its weight.
</h2>
```

Each unit slides up from behind a mask, so it enters from a clean edge rather
than simply fading. Line masks reserve room for descenders; a mask clipped to
the line box shears the tails off g, y, p and j, and that is the single most
common way this effect looks broken.

Line splitting measures real line boxes, so it re-runs after `document.fonts.ready`.
Do not call it on text that is still loading its face.

**One kinetic headline per act, at most.** Two competing for attention is noise,
and every heading assembling the same way is the templated rhythm this skill
exists to avoid.

---

*Source: scroll-craft (nateherkai/scroll-craft)*
