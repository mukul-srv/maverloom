---
tags: [craft, diagrams-and-backgrounds]
summary: "pulses along the lines"
---
Up: [[craft/DIAGRAMS-AND-BACKGROUNDS]]

## Diagram motion: one cycle of 2.5 to 4 s

- A diagram card's pulse is its own loop (not one per card group). The program is laid out as a ripple: each spoke, branch or route
  starts a beat after the one before it (0.24 to 0.5 s, the stagger), and the whole program is then fitted to ONE cycle of 3.2 s
  (`"motion": {"cycle": 2.5..4}`), the lines fading in the rest. `d.T` is always 2.5 to 4 s. It repeats.
  Below the hero two loops never share a screen: beside a looping fragment one of the two holds.
- It restarts from its first beat when the pointer enters the card (mouse and pen) or focus moves into it by keyboard.
- It runs only on screen. On a phone (under 640px) and under reduced motion it holds one still, the busiest moment; `"pulse": "none"`
  holds it too. `data-dg-still` holds it by hand and plays it while the pointer is on the card.
  A loop that runs gets the pause disc.
- The light is a gradient comet with a glow and a bright head (`"pulse": "dot"` is the head alone). The accent is only the light
  and what it reaches; lines are hairlines; the core is an ink tile. The card never moves, nothing starts on scroll.
- Grounds vary by default (`rings` round a hub, `none` under an orbit, a timeline or a sync, `dots` for flows; the diagram that leads
  a section adds `glow`); `ground` sets it. On kind other (the one still diagram of a product or service page) set
  `"ground": "none"` and `"motion": {"pulse": "none"}`: pattern, glow and pulses are tech only. Size: a flat drawing takes the next size up when that fits; `"size": "band"` or `"card"` forces it.
- Lines: hub spokes are straight rays from the core's rim (`"curve": "curve"`, `"elbow"` or `"swirl"` change them); flows bend in rounded elbows.

> In Maverloom: a pulsing diagram is Motion level 1 and up; with reduced motion or no script it holds its busiest still. The quoted keys and `data-dg-still` are the source diagram kit's settings, kept as names for the behaviours.

*Source: taste-skill (Leonxlnx/taste-skill)*
