---
tags: [craft, html-motion-pieces]
summary: "deciding whether a live HTML window is the right piece, and the one rule everything rests on"
---
Up: [[craft/HTML-MOTION-PIECES]]

## What it is and the mechanism

It looks recorded, but it's HTML. Each frame is computed, so it stays sharp at any size and pixel density, its words are real text, and it can loop, jump to a step, scrub, freeze for a screenshot and stand still for reduced motion, all from the same code.

**Every frame of the app is a pure function of one number.** A step's `View({ t })` draws everything inside the window at a fixed 1200 × 750 design size from `t` alone, where `t` is seconds into the step. One CSS scale (`--k = width / 1200`) then fits that stage to the window.

If you take that away, the demo breaks. When state lives in `setTimeout` chains, animation callbacks or effects, you can't jump to a step. It drifts after a hidden tab, screenshots differ between runs, and reduced motion catches it half-done. Designing responsively inside the window breaks it differently: text reflows at every width, the pointer misses its targets, and phones show a different app.

```jsx
import StepWindow, { Cursor, ease, typed, glide } from './scripts/StepWindow.jsx';

const ASK = 'The Ashen One, a knight in blackened armour resting on his sword';
function Prompt({ t }) {                           // t: 0 → dur, nothing else
  const text = typed(ASK, t, 0.9, 2.6);            // typed between 0.9 s and 2.6 s
  const made = ease(t, 3.4, 5.2);                  // the picture draws in
  const c = glide(t, [[0, 0, 900, 600], [0.2, 0.8, 520, 330], [2.8, 3.3, 760, 470]], [0.85, 3.35]);
  return (<>
    <App prompt={text} reveal={made} />            {/* the app's real markup at 1200 × 750 */}
    <Cursor {...c} />                              {/* last, over everything */}
  </>);
}
export const STEPS = [
  { id: 'prompt', name: 'Prompt', dur: 6, View: Prompt },
  // 3–5 steps, 4–8 s each
];
<StepWindow steps={STEPS} tabs={['The Ashen One']} label="Make a picture" />
```

`scripts/StepWindow.jsx` provides the window, its clock (`useStepClock`), the scaling, the steps bar, `Cursor`, and the helpers `ease`, `typed`, `cue`, `held` and `glide`. `HTML-MOTION-DEMO-CONTRACT.md` has the full API, and its film section covers the hero variant (many flows, a camera, beats).

> In Maverloom: `scripts/StepWindow.jsx` is the upstream kit's engine file and is not carried here; the mechanism (a pure View(t) on a fixed 1200x750 stage, one CSS scale) is what to build. This is an M2 piece; it plays only on screen and shows designed end frames under reduced motion.

*Source: html-demo (MengTo/Skills)*
