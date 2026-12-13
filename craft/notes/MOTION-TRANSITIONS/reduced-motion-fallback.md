---
tags: [craft, motion-transitions]
summary: "the additive reduced-motion pattern"
---
Up: [[craft/MOTION-TRANSITIONS]]

## Reduced-motion fallback

The opacity fade runs for everyone, and movement, scale and blur join it only without the preference:

```css
.panel {
  transition: opacity 150ms ease-out;
}

@media (prefers-reduced-motion: no-preference) {
  .panel {
    transition-property: opacity, translate, scale, filter;
    transition-duration: 300ms;
  }
}
```

In Tailwind, prefix movement, scale and blur utilities with `motion-safe:`:

```tsx
<div
  className={cn(
    "transition-opacity duration-150 ease-out",
    "motion-safe:transition-[opacity,translate,scale,filter] motion-safe:duration-300",
    open
      ? "opacity-100 motion-safe:translate-y-0 motion-safe:blur-[0px]"
      : "opacity-0 motion-safe:translate-y-3 motion-safe:blur-[4px]",
  )}
/>
```

In Motion, wrap the app in `<MotionConfig reducedMotion="user">`. It turns off transform and layout animations under the preference and keeps opacity. Blur still runs there, so branch on `useReducedMotion()` where a recipe animates `filter`:

```tsx
<MotionConfig reducedMotion="user">{children}</MotionConfig>

function Panel() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, filter: "blur(4px)" }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    />
  );
}
```

*Source: better-motion (jakubkrehel/skills)*
