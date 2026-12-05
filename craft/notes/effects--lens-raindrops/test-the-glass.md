---
tags: [craft, lens-raindrops]
summary: "final checks: local bending, screen attachment, aspect ratios, text legibility and GPU time"
---
Up: [[craft/effects/lens-raindrops]]

## Test the glass

Move a bright line behind a drop. The line should bend locally and remain sharp on the dry glass. Pan the camera; the field should stay attached to the screen. Compare idle, acceleration and shelter, then check the same bead at wide and portrait aspect ratios. Inspect the HUD at peak wetness. On low-end hardware, reduce the field target first and measure GPU frame time. Render a dry frame against the same unprocessed scene and compare their pixels.

> In Maverloom: "inspect the HUD" means check that page text and controls over the canvas keep AA contrast at peak wetness.

*Source: build-lens-raindrops (MengTo/Skills)*
