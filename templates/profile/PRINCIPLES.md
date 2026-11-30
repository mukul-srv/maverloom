# Principles and invariants: <name>

What holds across every expression of this identity (invariants), and what may change per project (dials). Invariants bend when a project's design thinking gives a reason; write the reason in an adaptation record. The accessibility floor does not bend.

## Invariants

| ID | Rule | Status (CONFIRMED / OBSERVED / PROPOSED) | Evidence | What would prove it wrong |
|---|---|---|---|---|
| S1 | | | | |

Always present, in every profile: **accessibility floor**: AA text contrast, visible focus, keyboard parity, a complete page under reduced motion and without JavaScript.

## Dials

| Dial | Range | Notes |
|---|---|---|
| Theme | | |
| Density | 1 to 5 | |
| Motion | 0 to 3 | |
| Play | 0 to 3 | |
| Accent | one of the tested accent sets, or a project accent with the same contrast checks | |

## Adaptation record (one per deviation)

```
project: <name>      date: <yyyy-mm-dd>
changed: <dial or rule>          from -> to
why (story reason): <one sentence>
invariant preserved: <ID>
scope: project-local | candidate-global
```

A change is project-local by default. It becomes global only through an entry in `DECISIONS.md` with the owner's approval.
