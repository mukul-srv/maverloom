---
tags: [craft, three-scene-weather]
summary: "making snow build and ease"
---
Up: [[craft/THREE-SCENE-WEATHER]]

## A blizzard is a slow envelope, not a state

Snow does not fall at one rate forever. Run a cycle — calm, build, blow, ease — and modulate the snow state with it:

```js
const BLIZ = [12, 6, 15, 8];                     // seconds
function blizzardAt(t) {
  let u = t % TOTAL; if (u < 0) u += TOTAL;
  if (u < BLIZ[0]) return 0;
  ...                                            // smoothstep in, hold, out
}
```

During the blow, open the flake pool, thicken the flakes, drive them sideways and pull the fog in. **Reset the phase clock to zero when you leave the snow state**, or arriving in snow drops you into the middle of a whiteout — a negative start offset wraps into the wrong phase and looks like a bug you cannot find.

*Source: threejs-weather (MengTo/Skills)*
