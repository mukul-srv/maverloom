---
tags: [craft, accessibility]
summary: "responding to prefers-reduced-motion, prefers-reduced-transparency and prefers-contrast"
---
Up: [[craft/ACCESSIBILITY]]

## Reduced motion, transparency and contrast preferences

Reduced motion doesn't mean *no* feedback — it means a gentler, non-vestibular equivalent. Respond to three independent signals and bake them into your components:

- **`prefers-reduced-motion: reduce`** — replace slides/springs/parallax with short opacity **cross-fades or static transitions**. Drop elastic/overshoot. Keep opacity/color changes that aid comprehension.
- **`prefers-reduced-transparency: reduce`** — make translucent surfaces frostier/solid: raise background opacity, drop the blur.
- **`prefers-contrast: more`** — near-solid backgrounds with a defined, contrasting border.

Also: avoid full-viewport moving backgrounds, slow looping oscillations (near 0.2 Hz / one cycle per 5s), and abrupt brightness jumps (ease dark↔light theme changes). Make large moving objects semi-transparent while they travel, and fade big surfaces out during a large reposition and back in once settled.

```css
@media (prefers-reduced-motion: reduce) {
  .sheet { transition: opacity 200ms ease; transform: none !important; }
}
/* After the light and dark rules, so these win. Set both the surface and its
   text, once per theme, or dark mode ends up with light text on white. */
@media (prefers-reduced-transparency: reduce), (prefers-contrast: more) {
  .toolbar { background: Canvas; color: CanvasText; backdrop-filter: none; }
}
```

`Canvas` and `CanvasText` follow the element's `color-scheme`. In an app with its own theme class, use that theme's solid surface and text tokens instead. Check both settings on at once, in light and in dark.

Don't add a dark version to an app that only has a light one. The toolbar would turn dark with the system while its text stays black.

*Source: apple-design (emilkowalski/skill)*
