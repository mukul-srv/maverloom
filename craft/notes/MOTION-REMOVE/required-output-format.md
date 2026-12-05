---
tags: [craft, motion-remove]
summary: "the removed, kept and cleanup report"
---
Up: [[craft/MOTION-REMOVE]]

## Required output format

### Part 1 — Removed and reduced

One row per change, ordered by how often the user hits it:

| # | Location | Was | Verdict | Deciding branch |
| --- | --- | --- | --- | --- |
| 1 | `CommandMenu.tsx:24` | 200ms scale + fade on open/close | Deleted | Keyboard-triggered |
| 2 | `ProjectCard.tsx:31` | `hover:scale-105` with shadow growth | Reduced → border color, 150ms, same curve | Tens/day hover |
| 3 | `sections/*.tsx` | `whileInView` fade-up on 9 sections | Deleted, `initial` opacity removed | No purpose |

### Part 2 — Kept (REQUIRED)

List up to 5 animations you considered and deliberately kept, each with the purpose that saved it. If none survived the gate, say so:

- `Toast.tsx:41` — enter from bottom edge. **Kept: prevents a jarring change; occasional frequency.**
- `Onboarding.tsx:88` — success confetti. **Kept: rare, first-time moment.**

Also list animations that stay but are badly built, for the audit in MOTION-AUDIT.md (e.g. "`Dropdown.tsx:12` — `ease-in` on enter, kept but should be `ease-out`").

This section is what separates this skill from deleting every transition in the codebase.

### Part 3 — Cleanup and verdict

List orphaned code removed and any dependency you propose dropping. Then one short paragraph: how over-animated the interface was, what it feels like now, and anything that needs a human to check on a real device (hover feel, perceived speed).

*Source: remove-animations (emilkowalski/skill)*
