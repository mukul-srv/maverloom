---
tags: [craft, cards]
summary: "any card that draws with WebGL"
---
Up: [[craft/CARDS]]

## Light on a laptop GPU

Every page must run on an integrated laptop GPU (2 GB shared), so:

- system.js mounts card grounds through `ui.grounds(document, fx)` (a page without system.js calls
  it itself, never `fx.mountAll`): each still ground is drawn once as it nears the screen, at up to
  2 device pixels (sharp on a 1.25-2x laptop), kept as a plain picture, and its WebGL context freed,
  one at a time, the panel on screen first (a scroll past a group never makes the one in view
  wait). A ground a fragment drives (the slider) carries `data-fx-live`: it is live near the
  screen only, at 1 device pixel, and draws only when it changes; under reduced motion it is baked
  like the rest.
- Live contexts: the page's one effect is the moving hero ground (system.js keeps it live) or one
  of these: the driven ground, the voice orb (dark surfaces only; on light it is CSS), a hover
  light (the featured plan's lap), an object. Never two of them on a page.
  `ui.grounds` bakes the card grounds one at a time (one context while baking, none after)
  and caps the `fx` library at 3 live contexts; the page's cap of 4
  (`IMAGERY-ICONS-PERF.md`) counts everything live at once, the effect, a scene and a moment's canvas included.
- An object or any raymarched canvas mounts when its panel nears the screen and is destroyed when
  it leaves; one per card group; never two objects and a moving ground in
  one view. It renders at most 1 CSS px per pixel (0.75 when large), about 1.5 megapixels, and
  stops off screen and in a hidden tab.

> In Maverloom: the calls named are the source's runtime; what transfers: a still ground is drawn once, kept as a picture and its context freed; one live effect a page; a canvas mounts near the screen, stops off screen and in a hidden tab.

*Source: taste-skill (Leonxlnx/taste-skill)*
