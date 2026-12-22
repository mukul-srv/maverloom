---
tags: [craft, three-lighting]
summary: "which light, what its intensity means"
---
Up: [[craft/THREE-LIGHTING]]

## Light Types and Units

| Light | Shadows | Intensity | Notes |
|---|---|---|---|
| AmbientLight | no | multiplier | Flat fill from every direction, also reflected by PBR materials |
| HemisphereLight | no | multiplier | Sky color from above, ground color from below, also reflected by PBR materials |
| DirectionalLight | yes | multiplier | Parallel rays (sun); shines at its target |
| SunLight (addon) | yes, cascaded | multiplier | Shadow frustum fitted to the view automatically |
| PointLight | yes, six faces | candela | Inverse-square falloff (decay 2) |
| SpotLight | yes | candela | Cone; inverse-square falloff (decay 2) |
| RectAreaLight | no | nits | Only MeshStandardMaterial and MeshPhysicalMaterial |
| LightProbeGridWebGL / LightProbeGrid (addons) | no | multiplier | Baked ambient inside a box-shaped volume (WebGLRenderer / WebGPURenderer) |

PointLight and SpotLight intensity is candela with inverse-square falloff (`decay` 2 by default): a 1-candela light 5 units away contributes 1/25, so useful values depend on distance and typically run to the hundreds (the official docs' examples use 80 to 1000). `light.power` sets the same thing in lumens. `light.distance` is a smooth cutoff range (0 means no limit). Directional, ambient and hemisphere intensities are plain multipliers with no unit. RectAreaLight intensity is nits (candela per square metre).

*Source: threejs-lighting (CloudAI-X/threejs-skills)*
