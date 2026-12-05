---
tags: [craft, three-scroll-worlds]
summary: "geometry, materials and textures, lighting and atmosphere"
---
Up: [[craft/THREE-SCROLL-WORLDS]]

## Give the world real detail

### Geometry

- Establish the large silhouette first, then medium forms, then small accents. A dense scatter of tiny props cannot rescue a weak silhouette.
- Give architectural edges believable thickness, bevels, joints, caps, reveals, and contact points. Paper-thin roofs and floating props expose the fake immediately.
- Use modular kits, instancing, merged static meshes, and LODs instead of duplicating unique geometry.
- Break repetition with authored clusters, scale/rotation ranges, decals, and material variation—not unbounded randomness.
- Keep collision and raycast proxies simpler than render meshes.

### Materials and textures

Use a coherent PBR surface stack where it improves the image:

| map | role | common failure |
| --- | --- | --- |
| base color | material identity and broad variation | baked highlights fight live lighting |
| normal | small directional relief | strength too high makes rubber or foil |
| roughness | controls highlight breakup and age | flat values make every object plastic |
| AO | contact and crevice grounding | multiplied too heavily makes dirty seams |
| metalness | separates conductors from dielectrics | gray values everywhere create implausible mud |
| emissive | practical lights, screens, runes | replaces light but does not illuminate nearby forms |
| alpha/transmission | foliage, cloth, glass, mist | sorting, overdraw, and depth artifacts |

- Set color textures to sRGB and keep normal, roughness, AO, metalness, and data textures linear.
- Keep texel density consistent within a camera range. Reserve 2K–4K maps for surfaces that genuinely fill the frame; use 512–1K atlases for most props.
- Prefer KTX2/Basis compression, Meshopt/Draco geometry compression, atlases, trim sheets, decals, and baked AO/light where appropriate.
- Add anisotropy only to shallow-angle surfaces that need it. Setting every texture to the maximum wastes bandwidth.
- Make wear causal: exposed edges polish, recesses collect grime, water leaves vertical or pooling traces, and paths compress vegetation. Uniform grunge reads as a filter.
- For foliage, use alpha-tested cards or instanced low-poly clusters before transparent blended planes. Transparency overdraw is often more expensive than geometry.

### Lighting and atmosphere

- Start with one authored key direction, a restrained environment/fill, and practical emissive sources. Add lights only when they create a visible relationship.
- Bake static bounce and contact where possible. Keep shadow-casting dynamic lights to roughly 1–2 on mobile and 2–4 on desktop unless profiling proves more.
- Use fog and haze to separate depth planes, not merely darken the scene. Keep the focal landmark inside the contrast window.
- Match emissive geometry, glow sprites, actual light intensity, and bloom threshold so lamps feel luminous without bleaching the frame.
- Use post-processing after the unprocessed frame is composed. Bloom, vignette, grain, chromatic separation, and depth of field must not hide weak materials or framing.

Record the detailed surface and light plan in the ledgers from THREE-SCROLL-WORLDS-LEDGERS.md.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
