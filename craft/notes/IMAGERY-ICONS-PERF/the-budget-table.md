---
tags: [craft, imagery-icons-perf]
summary: "the budgets a page is held to"
---
Up: [[craft/IMAGERY-ICONS-PERF]]

## The budget table

| Check | WARN | FAIL |
|---|---|---|
| Transfer (text gzipped) | above 1500 KiB | above 3000 KiB |
| Images total / largest single image | above 1200 / 350 KiB | above 2400 / 700 KiB |
| JS parsed / CSS | above 450 / 120 KiB | above 900 / 250 KiB |
| Requests | above 60 | above 110 |
| Font families / files / bytes | above 2 / 4 / 160 KiB | above 3 / 6 / 320 KiB |
| `<img>` without width and height (or CSS aspect-ratio) | 1 to 3 | 4 or more |
| `<img>` below the fold and not lazy | 1 to 3 | 4 or more |
| Oversized images, `<img>`, CSS background and SVG (natural over 2.2x the shown width) | 1 to 3 | 4 or more |
| Photos as CSS or SVG background below the fold (cannot be lazy) | 1 to 3 | 4 or more |
| WebGL contexts live (load, bottom, peak) | | above 4 (hard cap) |
| WebGL contexts made over the whole scroll | above 12 | above 24 |
| Long tasks / blocking time, median, WebGL off | above 8 / 1.5 s | above 20 / 4 s |
| FCP / LCP, median | above 2.5 / 4.5 s | above 4.5 / 8 s |
| Layout shift, median | above 0.1 | above 0.25 |
| Effect, object or component module loaded, never mounted | 1 or 2 | 3 or more |
| Broken request, sideways overflow | | any |

Sizes are KiB (1024 bytes). The 2.2x rule already covers a 2x screen; a photo that is also upscaled (natural under 0.75x shown) warns.

> In Maverloom: WARN and FAIL are the source checker's two levels: at step 9 read WARN as look again and FAIL as fix before the gate.

*Source: taste-skill (Leonxlnx/taste-skill)*
