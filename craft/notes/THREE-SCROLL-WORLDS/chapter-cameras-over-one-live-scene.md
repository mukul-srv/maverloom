---
tags: [craft, three-scroll-worlds]
summary: "one environment behind a hero, a story chapter and a footer, each with its own camera pose"
---
Up: [[craft/THREE-SCROLL-WORLDS]]

## Chapter cameras over one live scene

Build the terrain around a winding creek centerline. Sample that same height field when placing tree roots, boulders, grass clumps and camera rails. Give the near banks recognizable branch silhouettes. Use grouped tree instances farther away, varied by crown ratio, lean and spacing. Keep a distant ridge behind an unplanted gap so the fog has an interval to reveal.

Use one seeded world and renderer. Define an eye position, target and lens for each chapter. Look across the water in the opening, across a clearing for the story and above the trees for the closing wordmark. Drive the active pose with section progress. Damp the target in seconds and snap to the intended pose on a deep link. If two views must coexist, use clipped viewports or retain the outgoing frame during the handoff.

Let depth and elevation control the light in the valley. Keep the near branch sharp. Shore contact, a darker creek bed, a changing Fresnel term and a displaced reflection establish water depth. Render reflections at a smaller resolution when GPU time is tight. Where pricing calls for blur, cache just its background.

Measure frame intervals through chapter boundaries, with an entrance directly at the footer as well as from the top. Share geometry and decoded textures. Stop hidden views and support a deliberately composed still pose for reduced motion.

> In Maverloom: the woodland subject is an example, and "pricing" is a section of the source's demo page; the technique is one seeded world, one renderer, and one authored pose per chapter.

*Source: woodland-chapter-cameras (MengTo/Skills)*
