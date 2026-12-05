---
tags: [craft, fog-of-war-2]
summary: "the synthetic cases to cover"
---
Up: [[craft/effects/fog-of-war-2]]

## Pure perception tests

Use small synthetic obstacle fixtures. Cover:

- an unobstructed target exactly at the player range;
- a target just outside the player range;
- enemy range greater than player range;
- a target between the player and enemy ranges;
- the same target blocked by a wall;
- an active full-height wall;
- the same gate obstacle inactive;
- low cover below the sight line;
- an origin inside an obstacle;
- a zero-length query;
- negative range or padding clamped safely;
- deterministic repeated angular fills;
- an angular ray that hits a known wall distance;
- an angular ray with no hit returning the maximum range.

Assert `withinRange` and `lineOfSightClear` separately. A single `visible` assertion cannot explain why a case failed.

*Source: implement-fog-of-war (MengTo/Skills)*
