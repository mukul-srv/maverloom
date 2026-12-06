# Using the orchestra

The conductor (your session) plans and judges. Workers build. Scripts check. Spend the big model only on judgement.

1. **Start with flags that fit the job.** Existing app: `--lean` is automatic (current-app shots become the critics' floor). Greenfield: full, but ask for first screens before full mockups so a wrong direction dies early (your Zubaan stop was right; make it a step, not a rescue). Set `--brand`, `--motion`, `--ambition` every time.
2. **Give the conductor exact words.** Name the failing element and the target ("hero is empty; I want the room visible by 0.5s") not a score or a mood. It stores your words verbatim and carries them into every later round.
3. **One brief per worker, one note per brief.** Think tier (`brand-strategist`) writes the concept and five briefs once. Build tier (`visual-systems-designer`, `motion-specialist`, `design-systems-engineer`) gets the brief plus the single craft note it needs. Small tier (`task-runner`, `qa-synthesizer`, `reference-researcher`) runs scripts and chores. Max three at once.
4. **Wrap every worker.** `agent-guard.mjs snapshot` before, `diff <agent> --revert` and `audit <agent>` after. `LOOP` or `NO-REPORT` = replace the worker, never nudge it. Dev servers only through `maverloom serve`.
5. **Critics see the floor.** On an existing app every `blind-critic` gets `screenshots/floor*.png`. An empty critique is rejected and rerun.
6. **Approval needs evidence.** Before the final build, `gate-check.py --implementing` wants axe + 390 px (`qa-browser`), contrast, and a real-device report, or a written waiver with a reason.
7. **Close every run.** `maverloom close --project <Name> --score N --outcome "..."` stops servers, totals tokens and writes the journal line. Then distil lessons into `Learnings.md`.
8. **Read the token line.** After two runs, the `close:` lines show where tokens go; cut the pipeline docs that dominate, not by guess.

Underuse to avoid: skipping step 4 (no trace, no loop detection), skipping step 7 (no learning), asking workers for score or ranking (critics list gaps only), writing page code in the conductor session.
