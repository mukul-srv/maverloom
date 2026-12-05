---
tags: [craft, verify-and-iterate]
summary: "who verifies, with what, and which evidence counts"
---
Up: [[craft/VERIFY-AND-ITERATE]]

## Separate making from judging, and match proof to the work

### 3. Decompose and assign

Split the task into the smallest meaningful workstreams with clear ownership, inputs, outputs, and integration boundaries.

- Fan out only workstreams that are genuinely independent.
- Keep coupled edits with one owner to avoid racing changes.
- Give each worker the original task contract and only the context it needs.
- Require every worker to return an artifact or evidence, not a confidence claim.
- Keep one integrator responsible for cross-workstream consistency and regressions.

Use subagents or delegated workers when they are available, permitted, and useful. Otherwise, perform the workstreams sequentially while preserving the same ownership boundaries.

### 4. Separate making from judging

Do not let an implementer be the sole approver of its own work.

Give the verifier:

- the original task contract
- the acceptance matrix
- the candidate artifact
- the relevant benchmark or source material

Withhold the implementer’s rationale and self-assessment unless the verifier needs them to reproduce a check. Instruct the verifier to find failures first, cite evidence, reject unsupported claims, and return a gate-by-gate verdict.

For blind comparison:

- anonymize and randomize candidates when practical
- compare like with like using the same conditions
- keep the evaluator blind to author or candidate identity, not to the task or rubric
- do not call a comparison blind when obvious identity cues remain

### 5. Match proof to the work

Use the strongest verification surface available:

- **Code:** focused tests, typechecks, builds, linters, security checks, runtime behavior, and regression tests.
- **Visual work:** rendered output at relevant sizes, interaction checks, accessibility checks, and side-by-side comparison with an accessible reference.
- **Research or analysis:** primary sources, reproducible calculations, citation checks, and contradiction searches.
- **Writing:** factual checks, brief coverage, audience fit, structure, and an editorial pass against representative references.
- **Plans or decisions:** constraint coverage, dependency checks, failure scenarios, feasibility, and explicit tradeoffs.
- **External actions:** exact target resolution followed by post-action read-back.

Never substitute a self-rating for evidence. Never invent a benchmark, source, test result, screenshot, or blind verdict.

> In Maverloom: a verifier checks one build against its gates. Blind comparison is for a build against its benchmark or its own earlier pass, never for ranking design directions. External actions (posting, publishing, deploying, pushing) are the owner's and are not taken here.

*Source: iterate-until-verified (MengTo/Skills)*
