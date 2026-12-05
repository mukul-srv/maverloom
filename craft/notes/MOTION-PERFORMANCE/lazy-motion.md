---
tags: [craft, motion-performance]
summary: "loading a motion library in parts"
---
Up: [[craft/MOTION-PERFORMANCE]]

## Lazy Motion

`LazyMotion` loads Motion's features separately from the components, and the `m` components are the ones that work inside it:

```tsx
import { domMax, LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";

<LazyMotion features={domMax}>
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
</LazyMotion>
```

| Feature set | Covers |
| --- | --- |
| `domAnimation` | Animations, variants, exits and the hover, tap and focus gestures |
| `domMax` | Everything in `domAnimation`, plus drag, pan and layout animation |

Follow what the project already does. Never add `LazyMotion` to a project that imports `motion` directly, since mixing the two loads the full bundle anyway.

*Source: better-motion (jakubkrehel/skills)*
