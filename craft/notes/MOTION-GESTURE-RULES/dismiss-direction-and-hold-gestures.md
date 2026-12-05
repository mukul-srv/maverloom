---
tags: [craft, motion-gesture-rules]
summary: "choosing the dismiss axis; timing a hold-to-confirm and its cancel"
---
Up: [[craft/MOTION-GESTURE-RULES]]

## Dismiss direction and hold gestures

### Spatial consistency

**An element dismisses in the direction it entered.** Sonner's toast slides up from the bottom, so swipe-down dismisses it — enter and exit share one axis, which is what makes the gesture feel discoverable and intuitive without instruction. A gesture that dismisses along an axis the element never moved on has to be learned; one that reverses the entrance is *felt*.

### Hold gestures are asymmetric

Hold-to-delete and similar press-and-hold interactions use **`linear`** during the hold — the animation visualizes time passing, and time passes linearly; any other curve lies about how long is left. On release before completion, snap back fast with `ease-out`. The deliberate phase is slow and honest; the cancel is instant. Symmetric timing here is a bug.

*Source: gestures (emilkowalski/skill)*
