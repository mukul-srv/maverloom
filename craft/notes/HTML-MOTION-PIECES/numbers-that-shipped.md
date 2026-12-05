---
tags: [craft, html-motion-pieces]
summary: "durations, pointer timing, clock tick, thresholds"
---
Up: [[craft/HTML-MOTION-PIECES]]

## Numbers that shipped

| what | value |
| --- | --- |
| stage | 1200 × 750, `--k = clientWidth / 1200` |
| steps | 3–5 per window, 4–8 s each, 18–30 s per window |
| hold on the result | ≥ 1 s |
| typing | ~50 characters/s (90 characters in 1.8 s); a person reads it, nobody waits for it |
| pointer glide | 0.5–0.9 s, `cubic-bezier(0.55, 0, 0.25, 1)`; arrive 0.3–0.6 s early |
| click | 0.15–0.2 s pressed; arrow scale 1.15 → 0.98 |
| step fade-in | 0.45 s, `cubic-bezier(0.2, 0.7, 0.1, 1)` |
| scene crossfade | 300 ms lag before the next scene draws |
| clock | tick 40 ms (windows) or 50 ms (film); `dt ≤ 0.25 s`; on-screen threshold 0.3 (0.15 hero) |
| threads | 1.6 px at 0.8 opacity in the source node's colour; live: dashes `6 7` marching 0.7 s; quiet (brief, skill): 0.14 |
| camera | up to 1.2× on the step being made plus what feeds it; whole canvas 0.86–1.08×; glide 1.3 s `cubic-bezier(0.45, 0, 0.2, 1)` |
| time shown | 18 s of app time for every demo second |

*Source: html-demo (MengTo/Skills)*
