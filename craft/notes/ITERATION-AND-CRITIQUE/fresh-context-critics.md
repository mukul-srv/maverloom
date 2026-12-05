---
tags: [craft, iteration-and-critique]
summary: "what a critic gets and returns; the prompts for stills and video"
---
Up: [[craft/ITERATION-AND-CRITIQUE]]

## Fresh-context critics

- Fresh context: a new subagent with no history, no code, no brief and not your score. Do not tell it who built the work, how long it took or what you think of it.
- Input: the side-by-side images and the rubric with the bar. For video, contact sheets or the clip, with timecodes.
- At least two critics per round, three or more for big builds. A different model as one of them helps.
- Take the median per dimension. If critics differ by more than 10 points (or 1.0 on a 10-point scale), add another critic.
- Apply the calibration offset. Log raw and calibrated numbers.
- Without subagents, use a fresh session that gets only the images and the rubric. If that is not possible either, score it yourself and mark it "self-scored" in the ledger.

Prompt for stills:

```text
You are a strict art director seeing this work for the first time.
Each image shows a reference on the left and a render on the right.
For each image, score how close the right side is to the left side, 0 to 100, on:
composition, light, color, materials, detail density (near and far).
100 means a viewer could not tell which one is the reference. The bar is [99].
Then list the 3 biggest gaps per image: where (region), what is wrong, what to change.
End with the single weakest area across all images.
Format:
S01: composition NN, light NN, color NN, materials NN, detail NN
S01 gaps: 1) ... 2) ... 3) ...
Weakest: ...
```

Prompt for video:

```text
You are a strict film editor seeing this video for the first time.
Rate it from 1 to 10. Strong reference films in this style rate about [8.5].
Score separately: first frame, composition, light, color, motion and transitions, pacing,
and sound (write "not reviewed" if you cannot hear it).
List the 5 weakest moments with timecodes, what is wrong and what to change.
```

> In Maverloom: critics list gaps and never rank directions against each other; their scores are eyeballed working notes, and the bar figures in the prompts are placeholders, not targets.

*Source: cook (Leonxlnx/cook)*
