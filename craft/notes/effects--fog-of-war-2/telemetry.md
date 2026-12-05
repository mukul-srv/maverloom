---
tags: [craft, fog-of-war-2]
summary: "DOM-readable diagnostics"
---
Up: [[craft/effects/fog-of-war-2]]

## Telemetry

Publish compact, DOM-readable diagnostics:

- fog enabled state;
- selected ray count;
- player vision radius;
- enemy vision radius;
- visible enemy IDs;
- target player-visible state;
- target enemy-can-see-player state;
- target line-of-sight state;
- target distance;
- target return reason.

Telemetry makes browser validation deterministic without coupling production logic to the test harness.

*Source: implement-fog-of-war (MengTo/Skills)*
