---
tags: [craft, motion-choreograph-recipes]
summary: "a layoutId animation whose path cannot be tuned directly"
---
Up: [[craft/MOTION-CHOREOGRAPH-RECIPES]]

## Carry: steer a shared layout animation through its parent

You can't customize the path a `layoutId` animation takes, but you can move the container it lands in.

```tsx
<motion.div
  animate={{ y: 73 }}
  transition={{ delay: 0.13, duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
>
  {selected.map((img) => (
    <motion.img key={img.id} layoutId={img.id} src={img.src} />
  ))}
</motion.div>
```

The images morph into the bin *and* drop with it. Show the bin's front face with a delay timed to when the images have almost landed, so they never visibly pass through it.

*Source: choreograph (emilkowalski/skill)*
