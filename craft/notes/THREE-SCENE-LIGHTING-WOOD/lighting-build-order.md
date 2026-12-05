---
tags: [craft, three-scene-lighting-wood]
summary: "setting up the renderer, the one window, key, fill, wood, shafts and dust"
---
Up: [[craft/THREE-SCENE-LIGHTING-WOOD]]

## Lighting build order

1. Renderer: `NoToneMapping`, `LinearSRGBColorSpace`, `HalfFloatType` target with `samples: 4`, `autoClear = false`. Draw everything, additive shafts and dust included, into that target. Tone-map once in a last full-screen pass.
2. One window. Put the emissive paper, the key light's direction, the shaft planes, and the window card in the PMREM environment on the same line. Nothing else.
3. Key `DirectionalLight` 0xfff2df, intensity 2.0, 4096 shadow map (2048 under 820 px), `normalBias` 0.0045 (0.0085 at 2048), `bias` -0.00025, `shadowMap.autoUpdate = false` for a static room. Let a real wall with a real opening cast: the pool of light on the bench is then the window's shape.
4. Fill 0xaec7df 0.60-0.76 from the camera side, rim 0xffdeb4 0.72 from behind, hemisphere 0xb5c5d7 / 0x35281c 0.19. These only keep the shaded flank alive; they are not the look.
5. Wood: `MeshPhysicalMaterial` `ior 1.43`, `specularIntensity 0.72`, roughness `clamp(base * W.rough, 0.35, 1)`, procedural albedo/roughness/bump from one periodic noise field baked once (1024x1024 RGBA8, 64 cells, three octaves, mipmapped, repeat).
6. Shafts, then dust, then the last pass, then run `references/scorecard.mjs`.

> In Maverloom: the headless scorecard script is not carried; score the frame against THREE-SCENE-LIGHTING-RUBRIC.md.

*Source: 3d-wood-lighting-scorecard (MengTo/Skills)*
