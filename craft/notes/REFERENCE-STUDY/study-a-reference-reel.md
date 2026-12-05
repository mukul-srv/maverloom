---
tags: [craft, reference-study]
summary: "frames, captions, layouts, then one doc per section"
---
Up: [[craft/REFERENCE-STUDY]]

## Study a reference reel

Pick one reel in the format you want, from a creator whose reels perform (comments are the signal: the reference had more comments than likes, because its ask was a comment).

1. **Frames.** Every 0.1–0.5 s from the best stream you can get, at full size: `ffmpeg -i reel.mp4 -vf fps=4 f/%04d.jpg`, or playwright screenshots of the playing post. Tile them into one sheet (`-vf fps=2,scale=216:-1,tile=9x6`) to see the whole reel at once.
2. **Captions.** Read them off the frames (OCR, or by eye): their words, how many at a time, their look and where they sit on each layout.
3. **Layouts.** Write down each stretch with its layout, times and measurements on a 1080 × 1920 frame: the bubble's box and corners, the split's line, where captions sit. Note the transitions between layouts and when they happen.
4. **One doc per section**: what happens, what's on screen, the section's job, and a prompt that remakes it for any topic. Then one doc that says what the video is by the end (a lead magnet, a soft sell) and a master prompt for the whole format.

Never reuse the reference's footage, words or brand. It gives the structure, the timing and the layouts; everything in your reel is yours.

### A section doc

```markdown
# 01 · Hook — the reveal

**0:00–0:04.9 · HOOK (attention) · Layout 1: full visual, no camera**

## What happens
- …

## On screen
- …

## The job of this section
…

## Prompt
> Open on a full-screen [STRIKING VISUAL], 9:16 … **0–1 s:** … **1–3 s:** … **3–5 s:** …
```

*Source: html-reel (MengTo/Skills)*
