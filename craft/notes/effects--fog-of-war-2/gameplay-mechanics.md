---
tags: [craft, fog-of-war-2]
summary: "player and enemy asymmetry, presentation versus simulation, targeting, caching"
---
Up: [[craft/effects/fog-of-war-2]]

## Gameplay mechanics

### Player and enemy asymmetry

Evaluate player reveal with the player range. Evaluate enemy acquisition with the enemy range. A monster may begin pursuing from outside the player's reveal edge when it has a clear sight line. Walls must still block both.

This asymmetry produces pressure at the edge of visibility without making walls meaningless.

### Presentation versus simulation

Keep actor-root visibility for stage membership, death, spawning, and lifecycle. Hide unseen renderable descendants with render layers or another presentation-only system. Preserve each descendant's base layer mask so it restores exactly.

Include meshes, lines, points, sprites, and lights. Hide enemy telegraphs when the enemy is unrevealed.

Never write perception into `enemy.root.visible` when simulation or roster code consumes that property.

### Targeting and combat

Require player perception for:

- lock-on target validity;
- nearest-target acquisition;
- pointer or ray target eligibility;
- retaliation target selection;
- player-facing enemy counts;
- player attacks that require an exposed target.

Clear target lock when a target becomes occluded or leaves player range.

Require line of sight for enemy attacks and acquisition. Use enemy range for pursuit. Continue to simulate unrevealed enemies so pursuit, return, death, and damage state remain coherent.

### Per-frame caching

Cache one perception sample per enemy within a simulation phase. Clear and recompute after movement if later systems require final-frame positions. This avoids repeated obstacle scans while preventing stale targeting.

*Source: implement-fog-of-war (MengTo/Skills)*
