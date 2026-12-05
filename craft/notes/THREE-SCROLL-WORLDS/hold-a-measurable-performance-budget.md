---
tags: [craft, three-scroll-worlds]
summary: "budget table for phone and desktop"
---
Up: [[craft/THREE-SCROLL-WORLDS]]

## Hold a measurable performance budget

Start with these budgets, then profile on the actual target device:

| budget | mobile target | desktop target |
| --- | ---: | ---: |
| DPR cap | 1.25–1.5 | 1.5–2 |
| visible triangles | 150k–300k | 500k–1.2m |
| draw calls | 50–90 | 90–160 |
| shadowed lights | 1–2 | 2–4 |
| simultaneously blended full-screen layers | 2 | 3 |
| critical initial transfer | 3–6 MB | 5–10 MB |
| steady frame time | ≤16.7 ms ideal, ≤25 ms fallback | ≤16.7 ms |

These are starting envelopes, not success claims. Measure CPU, GPU, texture memory, shader compilation, long tasks, and first-interactive frame.

- Cap `dt` near `1/30` second after stalls.
- Pause on `document.hidden` and when the experience is not visible.
- Use a quality governor that lowers DPR and optional effects before deleting authored landmarks.
- Render secondary cameras, reflections, cloth simulations, and expensive particles only while relevant.
- Dispose geometries, materials, textures, render targets, observers, events, animation mixers, and RAF during teardown.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
