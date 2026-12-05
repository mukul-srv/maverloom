---
tags: [craft, scrollcraft-structure]
summary: "checking a planned build against every earlier one on six dimensions before building"
---
Up: [[craft/SCROLLCRAFT-STRUCTURE]]

## The fingerprint gate

### 4. The fingerprint gate

The registry lives at `<workspace>/FINGERPRINTS.md`, where `<workspace>` is
whatever `node runtime/scroll-craft/scripts/workspace.mjs` prints. It is per-user and it
starts empty: the gate is about not repeating **yourself**, so your first build
has nothing to clear and every build after it does.

A worked twelve-row registry ships as `EXAMPLES.md` in the scroll-craft
repository. Read it to see what a filled table looks like and which shapes tend
to collide. It is illustration, not constraint: those are somebody else's
builds and they do not gate yours.

**Before building:** read it. Every row is a shape that is now taken.

**Before writing markup:** check the planned build against every existing row on
these six dimensions.

| # | Dimension | What it records |
|---|---|---|
| 1 | Grammar | Which of §2, or a named new one |
| 2 | Nav treatment | What the chrome is and what it is for |
| 3 | Hero device | What the first screen does |
| 4 | Act-sequence shape | The device order, act count, total viewport-heights |
| 5 | Close pattern | How the last screen behaves and what the CTA sits in |
| 6 | Signature move | The one bespoke interaction, in a phrase |

**The gate: a new build must differ from EVERY existing row on at least 4 of the
6.** Not 4 of 6 on average across the table. Four against each row, individually.

Dimension 6 is free, because a signature move is unique by definition. So the
gate really asks for three more out of the remaining five, against each row, and
a build that changes only grammar and world will fail it.

**If the planned build fails the gate, change the plan, not the log.** Rewriting
a fingerprint row to make a new build fit is the one thing that makes this file
worthless. It is a record of what exists, not a description of what you wish
existed.

**After shipping:** append one row. Fill all six dimensions plus world and port.
Say plainly what it shares with prior rows, because the shared columns are what
the next build has to avoid.

---

> In Maverloom: the registry is `~/.maverloom/scroll-craft/FINGERPRINTS.md` (set `SCROLLCRAFT_HOME`). It holds structure only: no project content, names or facts.

*Source: scroll-craft (nateherkai/scroll-craft)*
