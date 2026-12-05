---
tags: [craft, verify-and-iterate]
summary: "the seven-step loop and the conditions for finishing or stopping as blocked"
---
Up: [[craft/VERIFY-AND-ITERATE]]

## Run the loop and stop honestly

### 6. Run the loop

Repeat:

1. Produce or improve the candidate.
2. Run every applicable gate.
3. Record `pass`, `fail`, or `blocked` with evidence.
4. Route each failure to the responsible workstream.
5. Make the smallest revision that addresses the evidence.
6. Re-run the failed gate and any affected regression gates.
7. Integrate only verified work.

Continue while required gates fail and a safe, in-scope action can make meaningful progress. Do not churn on the same approach after repeated failure; change the approach or report the blocker.

### 7. Stop honestly

Finish only when:

- every required gate passes
- the integrated result still satisfies the original task
- regressions relevant to the changed work have been checked
- evidence supports the final claims
- remaining unknowns are disclosed

Stop as blocked when a required gate depends on missing access, unavailable inputs, new authority, or an infeasible constraint. Name the exact blocker and the minimum next action. Do not weaken a gate merely to declare success.

### Completion checks

- The original task remains authoritative.
- Subjective ambition became observable gates.
- Independent work was separated without creating racing edits.
- Making and judging were assigned to different roles.
- Benchmarks were real, comparable, and honestly labeled.
- Failed gates drove revisions.
- The final claims match the collected evidence.

> In Maverloom: the loop is bounded to two passes between owner gates. After the second pass, stop, report every gate as pass, fail or blocked with its evidence, and let the owner decide what happens next. Gate results describe one build and never rank design directions. Nothing runs unattended for hours.

*Source: iterate-until-verified (MengTo/Skills)*
