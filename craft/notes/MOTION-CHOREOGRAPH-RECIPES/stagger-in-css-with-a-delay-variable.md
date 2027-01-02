---
tags: [craft, motion-choreograph-recipes]
summary: "a one-shot entrance (hero, intro) without a library"
---
Up: [[craft/MOTION-CHOREOGRAPH-RECIPES]]

## Stagger in CSS with a delay variable

Copy-ready patterns for the relationships in MOTION-CHOREOGRAPH.md. The values are starting points, so tune them on a recording.

For one-shot entrances (a hero, a personal site intro). Each element carries its own delay in a custom property, so you don't need one class per item. The gaps shrink as the group goes on (120ms, then 80ms), so it reads as a wave, not a metronome.

```tsx
<div className="stagger">
  <h1 style={{ "--delay": "0ms" }}>Title</h1>
  <p style={{ "--delay": "0ms" }}>First paragraph, same beat as the title</p>
  <p style={{ "--delay": "120ms" }}>Supporting paragraph</p>
  <div style={{ "--delay": "200ms" }}>CTAs</div>
</div>
```

```css
.stagger > * {
  animation: enter 0.6s ease backwards;
  animation-delay: var(--delay, 0ms);
}

@keyframes enter {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .stagger > * {
    animation-name: fade;
    animation-delay: 0ms;
  }
  @keyframes fade {
    from { opacity: 0; }
  }
}
```

- `backwards` holds the first frame during the delay so later items don't flash. Omit `to` to animate back to the element's own styles. With `both` or `forwards`, the transform can keep a fixed child anchored to the item long after the entrance ends.
- Changing a custom property on a parent recalculates styles for every descendant. That's fine for a one-shot entrance, but don't drive per-frame values (a drag) through an inherited variable on a large tree.

*Source: choreograph (emilkowalski/skill)*
