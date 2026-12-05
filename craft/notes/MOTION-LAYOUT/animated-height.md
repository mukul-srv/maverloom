---
tags: [craft, motion-layout]
summary: "a container whose content changes size"
---
Up: [[craft/MOTION-LAYOUT]]

## Animated height

The outer element animates to a measured number and the inner wrapper is what gets measured:

```tsx
const [ref, bounds] = useMeasure({ offsetSize: true });

<motion.div animate={{ height: step === "default" ? 388 : bounds.height }}>
  <div ref={ref}>{content}</div>
</motion.div>
```

`bounds.height` is `0` until the content mounts and is measured. A dialog that opens on a measured height therefore grows from nothing, which is why the first state above takes a fixed number.

Where the project has no measuring hook, this one is enough:

```tsx
import { useEffect, useState } from "react";

export function useMeasure<T extends HTMLElement>({ offsetSize = false } = {}) {
  const [node, setNode] = useState<T | null>(null);
  const [bounds, setBounds] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!node) return;

    const update = () => {
      if (offsetSize) {
        setBounds({ width: node.offsetWidth, height: node.offsetHeight });
        return;
      }
      const { width, height } = node.getBoundingClientRect();
      setBounds({ width, height });
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, [node, offsetSize]);

  return [setNode, bounds] as const;
}
```

`offsetSize` reads the layout size. `getBoundingClientRect` reads the painted size, which is wrong while an ancestor is scaling in.

*Source: better-motion (jakubkrehel/skills)*
