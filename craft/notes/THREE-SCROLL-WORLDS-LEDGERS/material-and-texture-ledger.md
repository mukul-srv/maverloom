---
tags: [craft, three-scroll-worlds-ledgers]
summary: "material families, colour-space and resolution contracts"
---
Up: [[craft/THREE-SCROLL-WORLDS-LEDGERS]]

## Material and texture ledger

Give every material family a causal surface story.

| material | base/normal/rough/AO | scale | response | variation | budget |
| --- | --- | --- | --- | --- | --- |
| basalt | 1K atlas + normal + rough + AO | 1.5 m repeat | rough `.72–.9` | damp lower edge, chipped decals | shared 4 maps |
| painted steel | trim sheet + normal + rough | 0.5 m trim | metal `1`, rough `.28–.55` | exposed-edge wear only | shared 2K set |
| paper lantern | base + alpha + emissive | unique UV | rough `.65`, emissive `1.8` | warm hue ±4% | 512 atlas |
| foliage | base/alpha + normal | card atlas | alphaTest `.35–.55` | 3 hue clusters | 1K atlas |

### Color-space contract

- Base-color and emissive color maps: `SRGBColorSpace`.
- Normal, roughness, metalness, AO, height, masks, LUT data: `NoColorSpace`/linear.
- HDR environment maps: load as linear HDR and process with PMREM.
- Do not use the same image file as both color and data without explicitly setting the correct interpretation.

### Texture-resolution contract

Estimate screen coverage at the closest authored camera:

```text
required texture pixels ≈ projected CSS pixels × device pixel ratio × 1.0–1.5
```

Round to a practical compressed size. Do not give every prop a 4K map. A repeated hero floor may justify a 2K tile; a background crate usually does not.

### Surface QA

Check materials under:

- neutral white test light;
- the final chapter light;
- a glancing highlight that exposes normal and roughness scale;
- the closest authored camera;
- mobile DPR and compressed-texture output.

Look for swimming UVs, inconsistent texel density, inverted normals, black AO from missing `uv2`, over-strong normal maps, sRGB data textures, and metallic dielectrics.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
