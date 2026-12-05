---
tags: [craft, iteration-and-critique]
summary: "writing what to take from each reference and fixing the camera or viewport preset every round reuses"
---
Up: [[craft/ITERATION-AND-CRITIQUE]]

## The shot list: one row per reference, fixed presets

`SHOTS.md` has one row per reference image:

| Shot | Ref | Shows | Camera | Take from it | Watch for |
|---|---|---|---|---|---|
| S01 | R01 | [temple on a cliff at dusk] | [low, 28mm, looking west, sun behind] | [warm rim light, haze layers, marble tone] | [far olive trees need detail] |

- Give every shot a fixed camera preset in code (position, target, field of view, time of day), so every round renders the identical framing.
- Render comparison stills at the aspect ratio of the reference.
- Write down what to take from each reference. One reference can lead on light and be ignored on layout.
- For UI, a shot is one screen state at a fixed viewport size.

*Source: cook (Leonxlnx/cook)*
