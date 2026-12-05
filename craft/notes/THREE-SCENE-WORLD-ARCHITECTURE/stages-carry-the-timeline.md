---
tags: [craft, three-scene-world-architecture]
summary: "captions, timing and sound for the build"
---
Up: [[craft/THREE-SCENE-WORLD-ARCHITECTURE]]

## Stages carry the timeline

Give each style a list of `[local caption, ENGLISH, target height]` and ease the plane between targets. The caption names what is happening, which is most of what makes a construction study legible:

```js
stages: [['準備','READY',0.00], ['石垣普請','STONEWORK',3.36],
         ['柱梁組立','TIMBER',6.24], ['白壁塗籠','PLASTER',8.80], ...]
```

Fire a one-shot sound on each stage change and a bell on the last. Keep the whole build short — four to five seconds — and put a large percentage somewhere quiet in the frame. People will rebuild it repeatedly if it is fast.

> In Maverloom: sound starts only on a user gesture and has a visible mute control.

*Source: threejs-towers (MengTo/Skills)*
