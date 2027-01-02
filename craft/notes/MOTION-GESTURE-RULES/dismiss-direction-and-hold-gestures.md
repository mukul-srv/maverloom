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

Fire the action from a timer you start on press, not from `transitionend`. A second press while the fill drains reverses the transition, and browsers shorten a reversed transition, so the action can fire early. Start the fill from empty on every press, so it always shows the time that's left.

Sliding off the button cancels. On touch, `pointerleave` won't tell you: the browser captures the pointer for the element you pressed. Check on `pointermove` that the finger is still inside the button's box.

*Source: gestures (emilkowalski/skill)*
