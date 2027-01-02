---
tags: [craft, critique]
summary: "running a UX critique of a page or flow: what to evaluate and what to return"
---
Up: [[craft/CRITIQUE]]

## Design review

Read relevant source files and visually inspect the live page when browser automation is available; think like a design director. When the app cannot run and committed visual-regression goldens or screenshot fixtures exist, inspect them and verify their target and freshness against current tokens, CSS, components, or assets.

Evaluate:
- **Design specificity:** Is the composition, interaction, and visual language grounded in this product, or could an unrelated product use it unchanged? Judge this before seeing detector output.
- **Holistic design:** Hierarchy, information architecture, emotional fit, discoverability, composition, typography, color, accessibility, states, copy, and edge cases.
- **Cognitive load:** Consult the Cognitive load section below and report checklist failures and decision points with more than four visible options.
- **Emotional journey:** Peak-end rule, emotional valleys, and reassurance at high-stakes moments.
- **Nielsen heuristics:** Consult the Heuristics Scoring Guide in CRITIQUE-HEURISTICS.md and score all ten heuristics from 0 to 4, marking any heuristic the mode-applicability rule allows as `n/a` rather than forcing a score.
- **Behavior:** Trace each control's failure path in the scripts (copy, submit, toggle); never judge behavior from a screenshot.
- **Persona red flags:** Select personas using the table in [critique-rubric.md](critique-rubric.md), plus 1 to 2 project-specific personas from PRODUCT.md's `## Users` when present, and walk each through the primary action.

Pass the path to [critique-rubric.md](critique-rubric.md) when Assessment A runs in a sub-agent so the parent skips loading it; read it directly when A runs inline or on native targets.

Report every defect as its own finding (`F1`, `F2`, and so on) with P0-P3 severity, heuristic, location, what is wrong, and the fix, without capping or bundling so the next run can verify each one. For every heuristic below 4, name the findings whose fixes earn its next point (`F3, F7 -> 3`), P0 and P1 first. Return the design-specificity verdict, heuristic scores with next points, cognitive load, emotional journey, 2 to 3 strengths, every finding, persona red flags, and provocative questions.

> In Maverloom: PRODUCT.md is the source's project brief; here use `.maverloom/FACTS.md` and `DIRECTION.md`. Heuristic scores are for one finished design; mockup directions are never scored or ranked against each other.

*Source: impeccable (pbakaus/impeccable)*
