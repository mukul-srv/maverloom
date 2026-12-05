---
tags: [craft, motion-transitions]
summary: "press feedback in CSS, Tailwind and Motion, with an opt-out"
---
Up: [[craft/MOTION-TRANSITIONS]]

## Scale on press

```css
.button {
  transition-property: scale;
  transition-duration: 150ms;
  transition-timing-function: ease-out;
}

.button:not(:disabled):active {
  scale: 0.96;
}
```

```tsx
// Tailwind
<button className="transition-transform duration-150 ease-out enabled:active:scale-[0.96]">
  Click me
</button>

// Motion
<motion.button
  whileTap={disabled ? undefined : { scale: 0.96 }}
  transition={{ duration: 0.15, ease: "easeOut" }}
  disabled={disabled}
>
  Click me
</motion.button>
```

`:enabled` never matches a link. A button that can render as `<a>` uses `:not(:disabled):active`, or `not-disabled:active:` in Tailwind 4.

### Static prop pattern

Where the button has no variant API to carry the opt-out, apply the scale class conditionally on a `static` prop:

```tsx
const tapScale = "enabled:active:scale-[0.96]";

function Button({ static: isStatic, className, children, ...props }) {
  return (
    <button
      className={cn(
        "transition-transform duration-150 ease-out",
        !isStatic && tapScale,
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

// Usage
<Button>Click me</Button>           {/* scales on press */}
<Button static>Submit</Button>       {/* no scale */}
```

*Source: better-motion (jakubkrehel/skills)*
