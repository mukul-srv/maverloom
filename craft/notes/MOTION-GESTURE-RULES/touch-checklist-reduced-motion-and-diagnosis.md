---
tags: [craft, motion-gesture-rules]
summary: "before shipping a gesture, and when one still feels wrong"
---
Up: [[craft/MOTION-GESTURE-RULES]]

## Touch checklist, reduced motion and diagnosis

### Touch checklist

Run through this for every gesture you ship:

- **Test on a real phone** — hit the dev server by local IP. Trackpad simulation lies about touch, and a 60Hz desktop monitor hides opacity-transition roughness that a 120Hz phone shows.
- **Hit targets ≥ 44×44px.** Enlarge small visual targets with an invisible `::before` hitbox instead of growing the layout.
- **`touch-action`** on the drag axis (`touch-action: pan-x` for a vertical drag, etc.) so the browser doesn't fight the gesture with native scrolling.
- **Gate hover effects** behind `@media (hover: hover) and (pointer: fine)` — touch fires phantom hovers on tap.

### Reduced motion

Tracking is direct manipulation — the user is producing the motion — so it stays. What reduces: momentum flings, bounce, and any decorative motion around the gesture. On release under `prefers-reduced-motion`, settle with a short opacity/position change instead of a bouncy spring.

### When it still feels wrong

A "weird" spring is usually fixed by increasing `damping`. A gesture that stutters is a performance problem — check the track-phase rules above first, then use `/improve-animations performance`. To diagnose a feeling you can't name, record the gesture and scrub it frame by frame.

---

Before/after examples and docs for this skill: https://aiforui.dev/skills/gestures

> In Maverloom: every gesture keeps a keyboard and non-pointer path, and touch targets stay at 44px or more.

*Source: gestures (emilkowalski/skill)*
