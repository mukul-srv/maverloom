---
tags: [craft, cards]
summary: "a control driving its ground, a number filled with an effect, a lit border"
---
Up: [[craft/CARDS]]

## Effects that are not backgrounds

- **The control drives the ground**: `slider` with `{"drive":{"param":"grain"}}` changes the
  panel effect as the thumb moves. Make it the group's loop. `{"compact":true}` keeps the name and
  the one slider, small enough for `.at-center` on a focal tile.
- **Data cut out of the UI**: `stat` with `{"window":true}` cuts its bars out, so the ground shows
  through them.
- **A number filled with an effect**: `.knock`, a still canvas under white text with
  `mix-blend-mode: darken` on dark (black text, `lighten`, on light); the card fill must be exactly
  `--card`.
- **A live object in the UI**: on a dark surface `voice` mounts `orb-sphere` as the call's orb, a
  pale nebula with specks of light (x.ai's voice orb); on a light surface it is a pearl drawn in
  CSS with clouds of the accent and the ink turning slowly inside it and a few specks of light, never
  a plain white disc. The accent is only the thin ring round it. Never a dark glass ball on a light card.
- **A real object, no photograph** (tech only): an object from `assets/objects` is the whole
  picture of a `.panel--top` on one of the lit palettes above, centred because it is the subject.
  It turns, never tilts the card.
- **A lit border** on the one featured object: `data-glow="edge-glow"` and
  `data-glow-params='{"fill":1,"wash":0,"speed":400,...}'` on the featured plan (never `data-fx`).
  It rests on a quiet accent hairline; on hover or keyboard focus one light runs round the edge
  (about 4.6 s, mounted for that lap only), then fades. Never on scroll or on view. The hairline is
  the plan's one accent, so its badge is quiet ink.

> In Maverloom: each bullet is an idea to build, named by the source kit's part (`slider`, `stat`, `voice`, `edge-glow`) and its options.

*Source: taste-skill (Leonxlnx/taste-skill)*
