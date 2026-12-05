---
tags: [craft, three-scroll-worlds-ledgers]
summary: "every interactive with its states and DOM proxy"
---
Up: [[craft/THREE-SCROLL-WORLDS-LEDGERS]]

## Interaction matrix

| id | object | available chapters | hover/focus | activate | keyboard/DOM proxy | exit/recovery |
| --- | --- | --- | --- | --- | --- | --- |
| inspect-core | core | 2.65–3.55 | rim +12%, label in | mixer clip + detail panel | `button[aria-controls=core-panel]` | close panel, restore orbit weight |
| lantern-note | lantern-left | 0.2–1.2 | warm light `.4→.7` | reveal note | real button after chapter heading | fades when chapter leaves |

Define for every interactive:

- raycast proxy and priority;
- hover/focus/active visuals;
- pointer, touch, and keyboard behavior;
- interaction availability range based on exact scroll progress;
- camera/parallax behavior while active;
- accessible name, role, state, and DOM control;
- cleanup when the user scrolls away mid-interaction;
- failure/fallback when the object or animation is unavailable.

Avoid interaction without feedback. A cursor change alone is not enough in a dark 3D scene.

*Source: build-threejs-scroll-worlds (MengTo/Skills)*
