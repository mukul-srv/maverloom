---
tags: [craft, iteration-and-critique]
summary: "the order of work in one pass"
---
Up: [[craft/ITERATION-AND-CRITIQUE]]

## The round

Each round:
1. Focus: open user feedback first, else the weakest dimension in the weakest shot.
2. Fix it in depth. Split independent parts across parallel subagents.
3. Render stills from the shot presets, same framing and aspect as each reference. For motion, render contact sheets and short clips.
4. Make side-by-side images: reference left, render right.
5. Measure what can be measured: color per region, frame time, seconds per rendered frame.
6. Score with fresh-context critics: subagents with zero context that get only the side-by-side images and the rubric, optionally from another model. Your own score is logged, never decisive.
7. Log the round in `ROUNDS.md`.

Never claim a check that was not run. If something was not measured, write "not measured".

> In Maverloom: each round's result is put to the owner at the gate, who decides whether another round runs; at most two passes run between gates.

*Source: cook (Leonxlnx/cook)*
