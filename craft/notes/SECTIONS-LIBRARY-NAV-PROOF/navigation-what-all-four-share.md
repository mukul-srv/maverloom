---
tags: [craft, sections-library-nav-proof]
summary: "any nav"
---
Up: [[craft/SECTIONS-LIBRARY-NAV-PROOF]]

## Navigation: what all four share

All four share the bar in `SECTIONS-SYSTEM.md`: fixed, opaque, 72px (56 on a phone), no rule under it, the
same at every depth; a panel opens after 150ms of hover with a fade and a 6px drop, a click on the
word goes to its section, never `preventDefault`. system.js adds the phone sheet, Esc and
`aria-expanded`; never write a second handler.

Every dealt navigation can use direct links alone. Use the panels below only for several related destinations.

> In Maverloom: a fixed, opaque bar that never changes on scroll is house style, one option.

*Source: taste-skill (Leonxlnx/taste-skill)*
