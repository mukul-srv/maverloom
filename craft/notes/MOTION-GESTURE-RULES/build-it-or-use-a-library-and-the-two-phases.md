---
tags: [craft, motion-gesture-rules]
summary: "starting any gesture: whether to hand-roll it, then the track-phase and release-phase rules"
---
Up: [[craft/MOTION-GESTURE-RULES]]

## Build it or use a library, and the two phases

How to build gestures that feel physical. A gesture is direct manipulation: while the finger is down, the UI is the finger; the moment it lifts, physics takes over. Every rule below follows from that split.

### First decision: build it, or use a solution that exists?

Doing a drawer gesture *right* means momentum-based dragging, overlay opacity matched to drag progress, velocity-aware dismissal, focus trapping, and Escape-to-close. That is weeks of edge cases, not an afternoon. **For a bottom sheet / drawer, default to [Base UI's Drawer](https://base-ui.com/react/components/drawer)** (`@base-ui/react/drawer`): swipe-to-dismiss, snap points, and focus trapping, because this is hard to hand-roll. If the project already uses another drawer library, such as Vaul, keep it. Build the gesture yourself only when no library covers the interaction (custom swipe cards, bespoke drag interactions).

### The two phases of every gesture

Walk this split for any gesture you build. Mixing the phases up is the #1 cause of gestures that feel wrong.

```
Is the pointer currently down?
├── Yes → TRACK phase: position maps 1:1 to the pointer.
│         No easing. No duration. No spring. The element IS the finger.
└── No  → RELEASE phase: physics finishes the motion.
          A spring seeded with the release velocity, or a CSS transition
          when the component is CSS-only (Base UI Drawer, hold-to-confirm). Never a keyframe.
```

#### Track phase rules

- **1:1 means 1:1.** Drive position from a `useMotionValue` (or direct `transform` writes), never a spring or a transition — a spring during tracking makes the element trail the finger and feel disconnected, like dragging something through syrup.
- **Write `transform` directly on the dragged element.** Never update a CSS variable on a parent to move children: CSS variables are inheritable, so every change recalculates styles for all descendants. This exact bug made Vaul's drag laggy past ~20 list items; setting `transform` on the element fixed it.
- **No React state per move event.** A re-render every pointermove drops frames. Motion values and direct style writes bypass the render cycle.
- **Rubber-band at the edges.** Dragging past a boundary should move the element a fraction of the distance (Motion: `dragElastic` ≈ 0.2), not stop dead — hard stops feel like hitting a wall; resistance communicates "there's nothing further" physically.

#### Release phase rules

- **Custom drags finish with a spring, seeded with the gesture's velocity.** The element should leave the finger at the speed it was moving. A fixed-duration ease here makes every fling land identically, which reads as fake.
- **Dismiss on distance OR velocity.** Passing a distance threshold (~40–50% of travel) dismisses, but so does a fast flick over a short distance. In Motion, read the distance from `onDragEnd`'s `info.offset` and track the speed yourself (see below). Distance-only thresholds make flicks feel ignored. The flick has to point the way the element is going (`Math.sign(velocity) === Math.sign(offset)`), or a quick flick back to cancel dismisses it. A flick back also wins over distance: past the threshold and moving home again still means cancel. If the finger rests before lifting, its speed is zero. Use the speed of the last move, or zero if that was more than ~50ms before the release: a finger that stopped sends no more moves, so the last one still looks fast. Averaging over a longer window hides a quick change of direction.
- **Bounce belongs only at the end of a drag.** A drag applies force — like throwing a ball at a wall — so a slight bounce on release feels physical. The same element closed by a button press gets **zero** bounce: no force was applied. Keep bounce at 0.1–0.3, and remember bounce scales inversely with element size (smaller elements need more bounce to read the same).
- **A cancelled gesture isn't a release.** `pointercancel` fires when the browser takes over, usually to scroll. Always return to rest and skip both tests. Motion calls `onDragEnd` for it too, so check `event.type === "pointercancel"`.
- **Leave the screen, not the box.** Animate a dismissed element past the edge of the viewport. One card width isn't enough on a wide screen, and it pops out of view while still visible.
- **Snap-back is fast.** If the gesture doesn't pass the threshold, return quickly with the spring — a slow snap-back feels like the UI is disagreeing with the user in slow motion.

> In Maverloom: Base UI and Vaul are the React drawer libraries the source prefers, one option among others; whatever is used is vendored locally.

*Source: gestures (emilkowalski/skill)*
