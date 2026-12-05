---
tags: [craft, three-scroll-worlds]
summary: "first frame first, then chapters"
---
Up: [[craft/THREE-SCROLL-WORLDS]]

## Load progressively

Make the first authored frame complete before loading the entire journey.

1. Inline or preload the critical shell, camera, first-scene geometry, smallest environment, and fallback poster.
2. Load the next chapter before it can enter; prefetch one or two chapters ahead.
3. Decode textures off the main interaction path and reveal a chapter only when its required assets are ready.
4. Keep a designed poster and semantic DOM visible if WebGL, a model, or a texture fails.
5. Report meaningful progress by required asset weight or completed groups, not an arbitrary timer.

Do not hide a 40 MB world behind a decorative percentage. Record the load plan in the asset ledger.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
