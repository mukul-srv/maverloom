---
tags: [craft, critique]
summary: "writing up the findings: score table, specificity verdict, priority issues, persona red flags, questions"
---
Up: [[craft/CRITIQUE]]

## Critique report

### Design Health Score
> *Use Assessment A's scores and the rating bands under [Scoring the report](#scoring-the-report).*

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | ? | [specific finding and next point, or "n/a" if solid] |
| 2 | Match System / Real World | ? | |
| 3 | User Control and Freedom | ? | |
| 4 | Consistency and Standards | ? | |
| 5 | Error Prevention | ? | |
| 6 | Recognition Rather Than Recall | ? | |
| 7 | Flexibility and Efficiency | ? | |
| 8 | Aesthetic and Minimalist Design | ? | |
| 9 | Error Recovery | ? | |
| 10 | Help and Documentation | ? | |
| **Total** | | **??/[applicable max]** | **[Rating band]** |

The applicable maximum is 4 times the number of scored heuristics (never print `/40` over a partial set). Score honestly: a 4 means genuinely excellent, and most real interfaces land between 20 and 32 out of 40. On Persuade and Experience surfaces, heuristics 7, 10, or any genuinely inapplicable heuristic may be marked `n/a` with a one-line reason, renormalizing the total and rating band (for example **24/32**) and recording both `max_score` and `na_heuristics` in the snapshot.

### Design Specificity Verdict

**Start here.** State whether the work feels authored for this product or category-interchangeable.
- **LLM assessment:** Unanchored evaluation of coherence, structural sameness, category-interchangeable choices, and missed product character.
- **Deterministic scan:** Summarize detector counts, file locations, newly caught issues, and false positives. On native platforms, write `not applicable (native platform)` instead.
- **Visual overlays:** If injection succeeded, note that overlays are visible in the **[Human]** tab and summarize console output; if injection failed, say no reliable overlay is available and give the fallback signal.

### Overall Impression
A brief gut reaction covering what works, what fails, and the single biggest opportunity.

### What's Working
Highlight 2 to 3 specific strengths and why they work.

### Priority Issues
List the 3 to 5 highest-impact problems ordered by importance, tagged with **P0-P3 severity**:
- **[F? · P?] What:** Name the problem clearly.
- **Why it matters:** How it hurts users or product goals.
- **Fix:** Concrete fix.

### Persona Red Flags
> *Use Assessment A's selected personas from CRITIQUE-PERSONAS.md plus 1 to 2 project personas from PRODUCT.md `## Users` and `## Brand Commitments` when PRODUCT.md has a `## Users` section.*

Walk each persona through the primary action and name the exact elements and interactions that fail them rather than generic persona traits.

### Minor Observations
Brief notes on smaller issues worth fixing.

### Questions to Consider
Provocative questions that could unlock stronger solutions.

### All Findings
Give the total count in chat (or the full table when no snapshot is saved). List every surviving finding one per row: `| ID | P | H | Where | What | Fix |`.

### Run Notes
Final chat only (exclude from persisted snapshot body so stale persistence status is never archived). Compactly report each skipped or failed step with the observed reason and fallback used, plus final snapshot write and trend status.

Be direct, specific, and honest: name exact elements, state user impact, give concrete fixes (never "consider exploring"), prioritize ruthlessly, and never soften criticism.

> In Maverloom: Assessment A is the design review in the section above; PRODUCT.md is the source's project brief, here `.maverloom/FACTS.md` and `DIRECTION.md`.

*Source: impeccable (pbakaus/impeccable)*
