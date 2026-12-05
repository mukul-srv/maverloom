---
tags: [craft, three-scene-water-ocean]
summary: "the far sea boils, glitter smears, crests fold, the horizon shows a line"
---
Up: [[craft/THREE-SCENE-WATER-OCEAN]]

## Ocean rules, each with the failure it prevents

All of these were A/B tested in the demo scene with the sim frozen, so only the one change differed between frames.

- **Fade every wave at its own footprint, in both the vertex and fragment shaders.** Without the fade, the 3–8 m waves are sampled below their wavelength. The far sea turns into dense grain right up to a hard horizon, and the sun's sheen on the far water disappears. Between consecutive frames, the flicker in the far band went from 2.3 to 5.8 grey levels on average, with the 95th percentile rising from 5 to 23. In motion, that reads as boiling.
- **Compute the normal in the fragment shader from the analytic derivatives.** If you shade from the interpolated vertex normal, detail disappears past the near field. The far sea turns into long smooth streaks that follow the mesh rings, and the glitter smears instead of breaking into sparkles.
- **Keep ΣQ below 1.** Steepness scales the sideways displacement. Past a sum of about 1, the Jacobian goes negative: the surface folds through itself, and the foam mask saturates into flat white slabs on the crests. `setSeaState()` lets amplitude keep rising but caps steepness at ΣQ = 0.95.
- **Clamp the reflection vector above the horizon: `R.y = abs(R.y) + 0.002`.** Some wave backs reflect downward. Without the clamp, those faces sample the flat lower half of the sky cube and read as pale grey smears with no glitter. At a grazing shot, 3–4% of the frame changed by as much as 154 levels.
- **Fog into the same haze function the sky draws.** One flat fog colour matches the sky only on the sun side. Everywhere else it leaves a hard line where the water meets the sky.
- **Scroll detail and foam textures with the floating-origin offset, using the same divisor as the sampling scale.** The reference sampled foam at `/9` and `/3.3` but offset it by `/11` and `/4.1`. At every 1200 m rebase, the foam pattern jumped by about 24 tiles. The module fixes this.
- **Wrap wave phases to [0, 2π) on the CPU in float64, including the floating-origin term.** If the shader receives raw time, `ω·t` passes 16,000 rad for the 3 m wave within an hour. That makes the float32 `sin()` argument the part that degrades first. This rule is precision reasoning and was not observed in the demo.
- **Query height with the same spectrum you render.** Gerstner waves move points sideways by up to 4.5 m here, so `height(x, z)` inverts the horizontal displacement with 4 fixed-point steps before it reads y. Reading `disp(x, z).y` directly was off by 0.15 m on average and by up to 1.17 m on steep crests, across 20,000 samples. After 4 steps, the worst horizontal miss is 0.18 m.

*Source: 3d-ultra-realistic-water (MengTo/Skills)*
