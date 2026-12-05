---
tags: [craft, three-scroll-worlds-qa]
summary: "colour space, UV density, physical response, compression"
---
Up: [[craft/THREE-SCROLL-WORLDS-QA]]

## Materials and textures

Run a neutral material-debug pass before judging the final grade.

### Color space

- Base color and emissive color maps display in sRGB.
- Normal, roughness, AO, metalness, masks, and lookup data remain linear.
- Environment maps use the correct HDR workflow and PMREM.
- Tone mapping and exposure do not clip the practical lights or crush surface variation.

### UV and density

- Compare a checker texture across hero surfaces and nearby props.
- Check texture scale at the closest camera endpoint.
- Confirm AO maps have valid `uv2` data.
- Inspect atlas padding and mip bleed at oblique angles.
- Confirm anisotropy is used on floors, roads, or labels that need it rather than globally.

### Physical response

- Rotate or move a neutral test light to inspect roughness and normal response.
- Metals have metalness near `1`; stone, wood, cloth, paint, and skin remain dielectric near `0` unless the shader has a deliberate layered model.
- Roughness variation follows construction, wear, moisture, or touch—not uniform noise.
- Contact zones have enough AO or baked grounding without black outlines.
- Emissive materials look luminous before bloom and coordinate with actual light or baked spill.
- Glass and transparent surfaces maintain stable sorting and do not erase objects behind them.

### Compression

- Compare source and shipped compressed textures on the target device.
- Check normal-map block artifacts, alpha fringes, color banding, and roughness posterization.
- Record shipped and decoded texture cost.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
