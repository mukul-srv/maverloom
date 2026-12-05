---
tags: [craft, motion-transitions]
summary: "sharing one spring across a surface"
---
Up: [[craft/MOTION-TRANSITIONS]]

## One transition for the surface

`MotionConfig` sets the default transition for every `motion` element inside it. A child overrides it only where it differs, as a tab indicator at `0.4` does:

```tsx
<MotionConfig transition={{ type: "spring", duration: 0.3, bounce: 0 }}>
  <Dialog />
</MotionConfig>
```

*Source: better-motion (jakubkrehel/skills)*
