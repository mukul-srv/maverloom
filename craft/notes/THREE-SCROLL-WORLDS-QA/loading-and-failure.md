---
tags: [craft, three-scroll-worlds-qa]
summary: "cold cache, throttled network, failed assets"
---
Up: [[craft/THREE-SCROLL-WORLDS-QA]]

## Loading and failure

Test under a cold cache and throttled network:

- critical first frame appears within the stated budget;
- semantic content and poster appear before optional 3D;
- progress represents real required groups;
- next-chapter prefetch completes before entry at ordinary scroll speed;
- fast-skip to an unloaded chapter shows a composed fallback and resolves without a blank flash;
- a 404 model or texture produces a recoverable chapter, not an endless loader;
- shader compilation is warmed before visible reveal;
- WebGL creation failure keeps the entire story usable;
- context loss pauses cleanly and offers a fallback/restoration path;
- history reload at depth restores exact chapter state after assets settle;
- failed optional effects do not block the world.

Use a loopback HTTP server for local testing; do not rely on `file://` behavior.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
