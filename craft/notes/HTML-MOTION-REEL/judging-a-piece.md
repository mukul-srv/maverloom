---
tags: [craft, html-motion-reel]
summary: "the brief for a blind judge, the rubric, a round, when to stop"
---
Up: [[craft/HTML-MOTION-REEL]]

## Judging a piece

For each scene NN there is `scene-NN.jpg`: 12 frames, left to right, top to bottom, at 4, 12, 20, 28 / 36, 44, 52, 60 /
68, 76, 84, 98 % of the scene's length. `lengths.txt` gives each scene's length in seconds (for a 5-second scene the frames are at
0.2, 0.6, 1.0, 1.4 / 1.8, 2.2, 2.6, 3.0 / 3.4, 3.8, 4.2, 4.9 s). `scene-NN-final.jpg` is the last frame, larger; open it only if you
need a closer look at something. Infer the motion from the sequence: what enters when, easing, weight, stagger, whether there's one
focal point at each moment, whether it builds to a composed final frame, whether anything is broken. A longer scene has to earn its
length: more time is no excuse for a static stretch.

Score each scene 1 to 10 (integers), as a shot in a launch film:
10 award-level, memorable · 9 excellent, nothing to change · 8 polished and ship-ready at the level of the best launch films ·
7 good but generic or with a visible weakness · 6 competent template · 5 mediocre, the execution distracts · 3-4 clearly broken in places · 1-2 barely works.
Weigh: motion craft and choreography · typography and layout (scale, hierarchy, spacing, legibility at video size) ·
restraint and taste (designed, not a template or a slideshow) · clarity (the message reads at a glance) · polish (no clipping,
overlaps, cramped or empty frames, stray artefacts, awkward first or last frames, static stretches).

Be harsh, specific and concrete. Do not grade on effort. Anything visibly broken caps at 5. Grade each against the bar, not against each other.

A reel is judged in a second, on a phone, with the sound off half the time. Judges see what a viewer sees: frames and a contact sheet, never the code or the plan.

### The bar

8 out of 10, set against reels the creator admires (for the shipped reel: "like the fil.design splash screen animations"). Say the bar before the first round and keep it.

### The rubric

Five criteria, each 0–2, for a section or the whole reel:

| criterion | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Background and atmosphere | flat or noisy | pleasant | a world, lit, that serves the subject |
| Camera, zoom and sharpness | soft, jumpy or empty frames | steady | moves with intent, crisp at every zoom |
| The reveal (the section's job) | missed | readable | lands on its word and surprises |
| Typography and titles | collides, cut by masks, outside the safe area | clean | cinematic: the serif sets up, the heavy word lands |
| Polish | visible glitches | minor nits | nothing to fix |

### A round

1. Render the section; take 12 frames at its key moments and a sheet every 0.25 s (`-vf fps=4,scale=216:-1,tile=…`).
2. Two absolute judges, blind (each a fresh agent given only the frames, the sheet, the bar and the rubric; no history, no names), each scoring 0–10 with a line per criterion and "what would make it a 9". **The lower score counts.**
3. A paired judge: two versions shown as X and Y in a random order (the key kept in a file the judge never sees), "which is better at each moment, and by how much". It catches a change that the absolute scores can't resolve.
4. Fix what both absolute judges name, structure before polish. Ignore what only a stills artefact causes (a word mid-mask in a still is fine in motion).

### When to stop

When the bar is met, or when the absolute scores come back flat for two rounds (within 0.5). Then say what's still short, as the judges named it, rather than polishing forever.

### The shipped scorecard (the hook, 0–8.6 s)

| round | judge A | judge B | kept | paired |
| --- | --- | --- | --- | --- |
| r1 | 7.0 | 6.5 | 6.5 | |
| r2 | 7.1 | 6.0 | 6.0 | |
| r3 | 7.5 | 7.3 | 7.3 | r3 beat r2 7–4–1 |
| r4 | 7.5 | 7.0 | 7.0 | r4 beat r3 7–3–2 |

Stopped after r4, flat at 7–7.5 for two rounds, short of 8. Still short, named by both judges: the zoom didn't fill the frame (a slab of background showed at one edge), the reveal's window was small with its tag chips about 11 px at phone width, and one serif line sat on the window's tab bar for a tenth of a second.

### Verify

- [ ] The first frame is the cover: the whole title over the hook's best picture, inside the 3:4 crop, readable at 360 px wide, no caption on it.
- [ ] Every beat lands on its word in the export (scrub a few at 0.25× with the sound on).
- [ ] Frames every 0.5 s: no title outside y 280–1640 or within 16 px of the sides, no caption on a face or over what the video shows, no bubble over a window's controls, no cursor in a demo piece.
- [ ] Every name, number and handle on screen matches Source.md, and every other person's work is credited.
- [ ] A frame rendered twice at the same t is the same picture.
- [ ] Lip sync holds at the start, middle and end (a plosive: p, b, m).
- [ ] Integrated loudness −14 LUFS ± 1, true peak under −1 dBTP; the voice's high band sits below the raw take's (the clean voice is in).
- [ ] Captions match what was said, word for word, with names spelled right.

> In Maverloom: the owner sets the bar and watches the piece at speed; judges see stills. Scores and the paired judge compare versions of one piece against its bar and never rank design directions. Two rounds at most between owner gates; the four-round scorecard is the upstream record.

*Source: url-to-motion-design (MengTo/Skills); html-reel (MengTo/Skills)*
