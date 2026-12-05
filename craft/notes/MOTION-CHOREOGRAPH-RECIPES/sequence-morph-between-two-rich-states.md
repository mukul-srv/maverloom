---
tags: [craft, motion-choreograph-recipes]
summary: "a container changing width and height between dense views"
---
Up: [[craft/MOTION-CHOREOGRAPH-RECIPES]]

## Sequence: morph between two rich states

`mode="wait"` is the safe default when a container changes width *and* height between dense views. To keep a crossfade anyway:

1. Render the active view twice. Copy A animates only the **enter**. Copy B is `position: absolute`, sits at `opacity: 0`, and only becomes visible while **exiting**: its exit is a keyframe that starts at `opacity: 1` and fades out.
2. Give the exiting copy its own transform depending on where the container is going. Scale it up if the next state is larger and down if it's smaller, with `scaleX` pulling it toward the center when the container narrows so it doesn't bleed out of the edges.
3. With a handful of states, hardcode these values (and the spring bounce) per state pair, and pass them through `custom`. Smaller states get more bounce.

*Source: choreograph (emilkowalski/skill)*
