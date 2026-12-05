---
tags: [craft, motion-gesture-rules]
summary: "a bottom sheet or drawer animated with CSS transitions (Base UI Drawer, Vaul)"
---
Up: [[craft/MOTION-GESTURE-RULES]]

## Sheets in CSS: the iOS sheet curve

Base UI's Drawer is unstyled, so its motion is yours to write. Use the curve Vaul uses to mimic the iOS sheet with pure CSS: `cubic-bezier(0.32, 0.72, 0, 1)` over **500ms**. The curve is extremely steep at the start — that's what lets a 500ms duration still feel snappy while landing with a spring-like gentle settle. Three rules for it:

- A **small floating drawer** (not touching the screen edge) should override to ~200ms — the 500ms iOS timing only reads right on a full-width edge-attached sheet:
  ```css
  .DrawerPopup    { transition: transform 0.2s cubic-bezier(0.165, 0.84, 0.44, 1); }
  .DrawerBackdrop { transition: opacity  0.2s cubic-bezier(0.165, 0.84, 0.44, 1); }
  ```
- **The component must feel like a single entity.** If the drawer opens in 200ms, its height changes and content crossfades must live in the same timing family — one slow sub-animation makes the whole thing feel broken.
- **No transition while the finger is down.** The popup has `data-swiping` during a drag, so turn the transition off there (`.DrawerPopup[data-swiping] { transition: none; }`), or the drawer trails the finger.

Mark interactive children with `data-base-ui-swipe-ignore` so pressing a button inside the drawer doesn't start a drag. On a widget that scrolls along one axis, like a horizontal row of chips, set it to `x` so vertical drags still move the drawer. With Vaul, the attribute is `data-vaul-no-drag`.

*Source: gestures (emilkowalski/skill)*
