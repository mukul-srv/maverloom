---
tags: [craft, html-motion-pieces]
summary: "one example, real references, scripted steps, pointer choreography, three rounds of shoot and compare"
---
Up: [[craft/HTML-MOTION-PIECES]]

## Workflow

1. **Pick one example and use it everywhere.** Choose one believable subject you own, such as a product, a character or a site (Fil used The Ashen One and Ashgrove), and run every window on it. Never show a client's, partner's or real person's canvas. A window full of real names you can't show is unusable, and different subjects in every window read as scraps.
2. **Gather references of the real UI before drawing anything.** Use screenshots, the docs' recordings (pull frames with `ffmpeg -ss 2 -i in.mp4 -frames:v 1 out.png`) and the app's source code. List the references for each step. Copy every label, menu item, toast and cost from the source with grep, never from memory. If a viewer who knows the app spots one invented word ("Processing…"), they stop believing the rest.
3. **Script the steps on paper.** A window gets 3–5 steps of 4–8 s, 18–30 s in all. Each step gets a beat to see the start (0.3–1 s), the action, the result appearing the way the app shows it (a working state, then the result), and at least 1 s holding on the result. Name the steps as the bar shows them, in 1–3 words ("Paste a link", "Inpaint").
4. **Write each step as named times, then derive state from `t`.** Use constants like `TYPE_FROM = 1.9, SEND_AT = 4.3, DONE_AT = 6.9`, then comparisons (`t >= SEND_AT`), `ease(t, a, b)` for anything that moves, `typed()` for typing and `cue()` for lists of changes. Keep times as constants at the top so the choreography reads like a script and can be retimed in one place.
5. **Draw the app at 1200 × 750 from those states.** Reuse the real app's markup and CSS where you can. Otherwise copy sizes from its stylesheet: rail width, top bar height, radii, type sizes. Prefix every class and `@keyframes` with the window's own prefix (`ximp-`, `xpic-`) and grep to confirm nobody else uses it.
6. **Choreograph the pointer like a person.** It arrives 0.3–0.6 s before a click, presses for 0.15–0.2 s, and glides 0.5–0.9 s between targets. Between actions it rests out of the way, and it fades when the viewer should look at the result. It must aim at real elements (`data-aim` measured from the DOM, or coordinates checked in a screenshot).
7. **Shoot, compare, fix: at least three rounds.** Take frames every 0.5–1 s through each step (`scripts/shoot.mjs`) and put them side by side with the references. Ask: would someone who uses this app believe it's a recording? Fix structure (layout, sizes, wording) before polish (motion).
8. **Check the edges.** Look at the reduced-motion end frames, phone widths (390 px and 340 px), a hidden tab coming back, and the console.

> In Maverloom: three shoot-compare-fix rounds are the upstream bar; run at most two between owner gates and show the frames. 'Fil' is the upstream author's own product, used as the worked example; `scripts/shoot.mjs` is the upstream shoot script (its method is in Shooting frames below).

*Source: html-demo (MengTo/Skills)*
