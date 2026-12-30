---
tags: [craft, critique]
summary: "writing up the findings: score table, specificity verdict, priority issues, persona red flags, questions"
---
Up: [[craft/CRITIQUE]]

## Critique report

### Write it for a person

**Every surviving finding from both assessments appears**, none capped or dropped; one fix in several places is one item naming each place: P0 and P1 under **Fix first**, P2 under **Worth fixing**, P3 under **Polish**, so counts equal `p0_count + p1_count`, `p2_count`, `p3_count`. Say "the design review" and "the automated scan"; name people by role ("someone on a phone who gets interrupted"), never by the rubric's persona names, and findings by headline. Leave out target, viewport, method, slug and steps that went fine; mention a failed step only when it limits trust in a finding. Print this shape:

```markdown
## <Page or product name>: design critique

*<Degraded line, only on a degraded run.>*

### The short version
<What works, what fails, the biggest opportunity: 3 to 5 sentences.>

### Does it feel made for <product>?
<Does it belong to this product, or could another use it unchanged?>

<One paragraph on the automated scan: what it found, where it agreed with the design review, what only it caught, each false positive and why. On native, write `not applicable (native platform)` instead. Mention the overlay only if it worked or its failure matters.>

### What's working
- **<Strength.>** <Why.> (2 to 3)

### Fix first (<count>)
**<Headline: the problem as the visitor meets it.>**
<Why it matters, one or two sentences.>
Fix: <concrete change>.
Where: <file:line, selector, or a tool's crop or measurement>.

### Worth fixing (<count>)
<Same shape.>

### Polish (<count>)
- **<Headline.>** <Fix, and where.>

### How different visitors fare
- **<Role>** <the exact element or interaction that fails them on the primary action>.

### Design health: <total> of <applicable max>, <rating>
| | Score | What would raise it |
|---|---|---|
| <row name> | <0-4 or n/a> | <headlines of findings whose fixes earn the next point> |

### Worth thinking about
- <2 to 4 provocative questions, including any tonal mismatch.>
```

A group with no findings gets no heading. Every problem named anywhere is an item; other sections only point back to items. Visitors: Assessment A's personas. Health rows, heuristics 1 to 10 in order: You can tell what's happening; Speaks the visitor's language; Easy to undo and get out; Consistent; Prevents mistakes; Nothing to remember; Fast for people who come back; Nothing unnecessary; Helps recover from errors; Help when it's needed.

The applicable maximum is 4 per scored heuristic (never `of 40` over a partial set). Score honestly: 4 is excellent; most interfaces land at 20 to 32 of 40. On Persuade and Experience surfaces, heuristics 7, 10 or any genuinely inapplicable one may be `n/a` with a one-line reason, renormalizing total and band (**24 of 32**) and recording `max_score` and `na_heuristics`. The rating is the band word from [Scoring the report](#scoring-the-report), lowercase.

Be direct and specific: exact elements, user impact, concrete fixes (never "consider exploring"), no softened criticism.

### Reference block

Append to the saved report after the reply, never to chat (except delegated runs), so polish and the next critique match findings:

```markdown
#### All Findings
| ID | P | H | Where | What | Fix |
#### Heuristic Scores
<1: 3, 2: 4, ... with n/a where marked>
#### Run Details
<Method line, then each skipped or failed step with its reason and fallback>
```

All Findings: one row per reply finding, `F1` onward, same headline. The method line is `Method: dual-agent (A: <agent-id> · B: <agent-id>)`, `Method: single-context (<reason>)`, or for native:
- Native: `Method: design review only (detector not applicable, native platform)`

Run Details covers only steps before the report, so stale save status is never archived.

> In Maverloom: Assessment A is the design review in the section above; PRODUCT.md is the source's project brief, here `.maverloom/FACTS.md` and `DIRECTION.md`.

*Source: impeccable (pbakaus/impeccable)*
