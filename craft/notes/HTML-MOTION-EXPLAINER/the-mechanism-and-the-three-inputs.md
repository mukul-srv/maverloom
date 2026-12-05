---
tags: [craft, html-motion-explainer]
summary: "why every frame is a pure function of one number, and look, shape and camera as settings"
---
Up: [[craft/HTML-MOTION-EXPLAINER]]

## The mechanism and the three inputs

An explainer is a voice with pictures cut to it. This skill writes the voice, then draws every picture in HTML from one number: the film's seconds. Each thing on screen lands on the word that names it, because its time *is* that word's time (`T.clock` is when the voice says "clock"). It looks like motion design and it's a web page, so its look, its shape and its camera are settings, not rebuilds.

**Every frame is a pure function of one number, and every time is a word.** A scene sets everything from `t`, the film's seconds. `HTMLExplainer.times(WORDS)` names each word of the voice (`T.clock`, `T.clockEnd`, a word said again `T.look2`). A renderer calls `window.__frame(t)` once a frame and screenshots; nothing reads a clock.

```js
// film.js: a scene. No colour, no font, no pixel of layout from the shape.
const T = times(window.WORDS);
const step3 = {
  id: 'step3', from: T.three - 0.12, tone: 3,
  draw(t, $, f) {
    show($('.x-head'), t, T.three);            // when; the look says how
    show($('#code'), t, T.clock);              // lands on the word "clock"
    ring($('#last'), t, T.word);               // a thin line, on "word"
    $('#code').textContent = `T.clock = ${T.clock.toFixed(2)}`;
  },
};
film({ words: window.WORDS, end: T.end + 2.4, scenes: [hook, step3, end] });
```

Take that away and all of it breaks. A scene on CSS timelines or timers plays at its own pace, so a new voice means animating it again, and the cuts drift a few frames every time. A frame drawn from `t` is the same picture every run, so a re-render changes only what you changed.

### The three inputs

None of these touches a scene. Read them from the person, or use the defaults.

| input | how it's set | default | what it changes |
| --- | --- | --- | --- |
| **Look** | `<html data-look="…">` or `?look=`, one block of `--x-` variables (`HTML-MOTION-LOOKS-SOUND.md`) | read from their site, else ask for a style | type, colour, corners, edges, where the headline sits, window chrome, picture treatment, captions, and how things move |
| **Shape** | `shape:` or `?shape=`: `4:3`, `16:9`, `1:1`, `9:16` | where it'll be seen; `4:3` if nobody says | the stage (short side always 1080) and every region: `--pic-x`, `--head-y`… |
| **Camera** | `camera:` or `?camera=on` | **off** | off: no slots, no kept corner, scenes fill the frame. On: `references/camera.md` |

`show(el, t, at, leave)` is why a look can move differently without a change to a scene: the scene says when, and `--x-motion` (`rise`, `fade`, `snap`, `wipe`) says how. A look's block of variables can sit on any element too, which is how the film shows three looks side by side.

> In Maverloom: `HTMLExplainer` is the upstream kit's engine and `references/camera.md` (the presenter camera) is not carried here; the mechanism to build is window.__frame(t) with every time named after a word.

*Source: html-explainer-video (MengTo/Skills)*
