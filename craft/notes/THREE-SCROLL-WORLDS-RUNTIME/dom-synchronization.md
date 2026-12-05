---
tags: [craft, three-scroll-worlds-runtime]
summary: "which state drives which DOM update"
---
Up: [[craft/THREE-SCROLL-WORLDS-RUNTIME]]

## DOM synchronization

Keep DOM updates event-based. On chapter or interaction change, toggle stable classes/attributes rather than writing every style on every frame.

Use exact state for:

- active navigation and `aria-current`;
- chapter URL/hash;
- DOM reading ownership;
- interactive button availability;
- foreground stage ownership;
- analytics milestones.

Use smooth state for:

- visual word/element entrances;
- local opacity and translate interpolation;
- camera-matched scrim intensity.

Preserve complete accessible text when visually splitting headings:

```html
<h2 aria-label="The archive wakes beneath us">
  <span aria-hidden="true"><span>The</span> <span>archive</span> …</span>
</h2>
```

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
