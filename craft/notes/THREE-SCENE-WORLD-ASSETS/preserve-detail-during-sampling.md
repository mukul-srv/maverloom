---
tags: [craft, three-scene-world-assets]
summary: "mipmaps, anisotropy and foliage cutouts"
---
Up: [[craft/THREE-SCENE-WORLD-ASSETS]]

## Preserve detail during sampling

Enable mipmaps and appropriate minification filtering for ordinary static textures. Use anisotropic filtering for grazing-angle floors, roofs, and timber, capped by `renderer.capabilities.getMaxAnisotropy()`. Compare moderate values before assigning the maximum everywhere; anisotropy improves oblique sampling, not missing source detail.

For foliage cutouts, pad atlas cells, bleed edge color into transparent texels, and preserve alpha coverage across mip levels. Inspect distant cards against a bright sky for dark fringes or disappearing leaves. Do not threshold every mip blindly; choose a method compatible with alpha testing or alpha-to-coverage.

*Source: 3d-high-resolution-textures (MengTo/Skills)*
