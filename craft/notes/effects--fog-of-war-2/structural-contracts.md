---
tags: [craft, fog-of-war-2]
summary: "the bounded renderer architecture to protect"
---
Up: [[craft/effects/fog-of-war-2]]

## Structural contracts

Protect the bounded renderer architecture:

- exactly one fog `ShaderMaterial`;
- no fog-specific `WebGLRenderer`;
- no `EffectComposer`;
- no `WebGLRenderTarget`;
- no per-ray meshes;
- one full-screen plane;
- one data texture;
- desktop ray count greater than mobile;
- desktop ray count no greater than `256`;
- mobile ray count at least `96`;
- maximum opacity in a restrained range such as `0.28–0.42`;
- five neighboring angular samples present;
- radial and obstacle fog combined with `max`;
- no allocations inside the hot update loops beyond ephemeral scalar or stack values.

Prefer semantic tests of exported functions. Use source contracts only for architecture that is otherwise expensive to instantiate under Node.

*Source: implement-fog-of-war (MengTo/Skills)*
