---
tags: [craft, cards]
summary: "what sits behind UI in a panel"
---
Up: [[craft/CARDS]]

## Grounds

Shader grounds in panels are for tech pages (software and hardware; a gaming page has no feature
cards of UI), one card group a page, still, from the family of the
page's one effect. On a product or service page a panel holds the client's
photograph (`<img class="frame__img">`, zooming 1.02 to 1.03 inside it when the card links), real
icons, a still diagram or a small finished picture of the feature's own moment on a flat `--g-alt` or `--g-main` panel (`craft.md`, A picture in every card; `assets/craft/pairs/feature-grid.html`); a place has no feature cards. An icon alone in a tinted square is not a picture.
A product window, code card or UI fragment takes the neutral matte of its section. Set `data-matte="colour"` on an art-directed frame to use the named ground.

- One ground id for the card group, a new `data-fx-seed` per panel, never the id of the hero's
  effect (one effect in hero, cards and close reads as a stock motif).
- **Behind a fragment, a soft field**: `grain-gradient`, `gradient-mesh`,
  `silk-folds` (and other mesh, grain and material families). Never a pattern that fights the UI:
  no `grid-pulse`, `ruled-grounds`, `contour-lines`, `dot-terrain`, `ridgeline`, `halftone-screen`
  or `bayer-dither` behind a window, list or card. Those are pictures on their own: a panel with
  no fragment, an object's print, or the data cut out of the UI (below).
- Lit behind UI, on both themes: give each panel that holds UI a light `data-fx-palette` of its
  own, the same in light and dark. On the dark page it is clearly lighter than the card (3:1 or
  more), so page, card, panel and UI are never four near-black layers; on the light page it is a
  clear step darker than the white UI. The palettes in the showcase:
  - A painted game-world panel: `{"bg":"#a3b0b6","accent":"#c49a6c"}` with params `"blur":1,"brush":0.35,"slope":0,
    "hillY":0.3,"horizon":0.62` (a level mist over warm sand, fully soft). Never a blue sky over a
    green hill with a diagonal crest: it reads as a stock desktop wallpaper, not a crafted ground.
    At most one painted panel in a card group (one per page is better); the others keep their section’s neutral matte.
  - sand: `{"bg":"#d9ccb7","surface":"#e9e0d2","ink":"#2a2622","accent":"#a8794a"}`
  - sky: `{"bg":"#c6d3df","surface":"#d6e0e9","ink":"#25303a","accent":"#3f6a92"}` (silk-folds
    takes a softer accent, `#7f9fbd`, with `"tone":1`)
  - sage: `{"bg":"#cdd6c6","surface":"#dce3d6","ink":"#262d24","accent":"#6c8e63"}`
- A calm hue of its own keeps the page's accent rare. Never violet or lavender.
- Hold every ground still in a card: `speed` 0 or `drift` 0, and `grainMotion` 0 on
  grain-gradient (its film grain moves otherwise). Where the bottom fade shows the ground, calm it
  there (`calmY` near 1) so the fade meets a quiet field, not a bright highlight.
- A ground shows something behind something. A strip of effect under a stat or a line of text, holding
  nothing, is decoration: leave the card plain (a "64%" tile is a number and one line).

> In Maverloom: the sand, sky, sage and painting palettes are example dress, the violet ban is house style, and shader grounds being tech only follows the source's kinds; here the concept and the Motion dial decide. `data-fx-seed`, `data-fx-palette` and the params are its effect library's settings.

*Source: taste-skill (Leonxlnx/taste-skill)*
