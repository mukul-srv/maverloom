---
tags: [craft, copy-interface]
summary: "writing up a copy review"
---
Up: [[craft/COPY-INTERFACE]]

## Reporting

**Verification.** Check every label against the action it invokes, every error for a stated fix and every term against the inventory. Read locale files as well as components. Report strings supplied by the server or a CMS that you could not see as `Not verified`.

**Severity.** `HIGH` misleads the user or hides how to recover from an error. An error that names no way to recover is always `HIGH`, as is a destructive action with neither confirmation nor undo. `MEDIUM` makes copy harder to act on or to translate, or breaks voice, terminology or capitalization consistency. `LOW` is isolated wording polish.

**Format.** Group findings under the principle each violates, ordered by severity, one row per root cause listing every location it appears in:

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |

`Location` is `path/to/file:line`. `Why` names the principle and the user impact.

End with `Block` when any `HIGH` remains, `Approve` otherwise, leaving the rest in the table as work to do. Never `Approve` coverage you did not inspect. With nothing to report, state "No actionable writing findings" and report verification.

> In Maverloom: `Block` and `Approve` are the reviewer's recommendation; the owner decides at the gate.

*Source: better-writing (jakubkrehel/skills)*
