---
tags: [craft, fog-of-war]
summary: "the single source of truth"
---
Up: [[craft/effects/fog-of-war]]

## System contract

Use one source of truth:

```text
active obstacle proxies
  -> point-to-point perception -> AI, attacks, target lock, presentation
  -> angular visible distances -> 1D lookup texture -> fog shader
```

The shader visualizes perception. It does not decide whether an enemy can see, attack, or be targeted.

The proven implementation uses an orthographic Three.js camera, but the ownership model applies to other camera types. Only the ground reconstruction changes.

Its four-corner reconstruction assumes that the visible gameplay region is locally horizontal at the player's ground Y. For sloped or multi-level terrain, reconstruct world position from the authoritative surface, a depth buffer, or terrain intersection instead of stretching one plane across the screen.

*Source: implement-fog-of-war (MengTo/Skills)*
