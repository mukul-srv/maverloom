---
tags: [craft, iteration-and-critique]
summary: "analysing reference videos frame by frame"
---
Up: [[craft/ITERATION-AND-CRITIQUE]]

## The motion inventory

"All the text moves like this" is about 1% of what a reference video holds. Extract all the small things.

1. Extract frames:
   `ffmpeg -i refs/V01.mp4 -vf fps=10 refs/V01/f_%04d.png`
   Around cuts and transitions, extract every frame of that range by adding `-ss` and `-to` and dropping the fps filter.
2. Make contact sheets to see the rhythm:
   `ffmpeg -i refs/V01.mp4 -vf "fps=2,scale=480:-1,tile=6x5" refs/V01_sheet_%02d.png`
3. Write `MOTION.md` with one line per effect: reference, timecode, what moves, how (easing, duration, direction), why it works.
4. Choose from the list: a core of about 20 strong effects plus 50 to 80 small ones, without overloading the piece. Take from many references. Never copy one element 1:1 or in an obvious way.
5. Never name the source clips in public files.

> In Maverloom: the inventory feeds the motion score at step 8; take from many references and never copy one element.

*Source: cook (Leonxlnx/cook)*
