---
tags: [craft, imagery-icons-perf]
summary: "before trusting a timing"
---
Up: [[craft/IMAGERY-ICONS-PERF]]

## Reading performance numbers

Reading the numbers:

- **Timing is a median of 3 loads** with the spread printed (`runs 3, 33..161`). One load on a CPU is noise; a wide spread means the host was busy.
- **Host load** is sampled before and after. Above 50% the check says so and caps timing at WARN: rerun when the machine is idle before believing a timing FAIL.
- **FCP and LCP are CPU-rendered.** Compare pages with each other, never with field data.
- **WebGL off is a proxy, not a verdict.** SwiftShader runs shaders on the CPU and would swamp the main thread, so long tasks and blocking time come from loads where every WebGL piece shows its still fallback. That is different work from the shader: shader compile and link on a real GPU is not measured, and the INFO line with WebGL on is for orientation only.
- Counts (images, contexts, modules) and bytes are exact; they do not depend on host load.

> In Maverloom: these lines describe the source's own headless performance check; they hold for any headless timing taken at step 9.

*Source: taste-skill (Leonxlnx/taste-skill)*
