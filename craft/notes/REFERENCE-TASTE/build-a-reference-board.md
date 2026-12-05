---
tags: [craft, reference-taste]
summary: "five lanes, the sourcing rule, the board format, what not to do"
---
Up: [[craft/REFERENCE-TASTE]]

## Build a reference board

Create `.tastemaker/reference-board.md` on cold starts and major redesigns.

Use five lanes:

1. **Direct competitors:** what this category already ships. For hero sections specifically, `references/hero-guidelines.md`'s "real reference check" names two fast sources: `inspo` MCP when connected, and supahero.io (a human-curated directory of real, individually-linked hero sections) as a manual browse.
2. **Adjacent products:** tools or brands with a similar audience, but a different category.
3. **Cultural sources:** publications, physical objects, places, rituals, or graphics the audience already understands.
4. **Interface systems:** official design systems or product languages that fit the surface.
5. **Anti-references:** common category defaults this project should avoid.

**If a web search or web-fetch tool is available in this session, using it here is mandatory, not optional.** This is the actual point of failure in practice: the tools are available in most sessions, but "if web search or screenshot tools are available" reads as permission to skip them when writing an inferred board is faster, and an inferred board is what the model defaults to under time pressure — which quietly turns "grounded in real references" back into "grounded in the model's memory of good UI," the exact thing this file exists to prevent. Concretely, before writing the design read:

1. Run at least one real search for the product's category (e.g. "best \<category\> landing pages 2026", "\<category\> SaaS design", the names of 2-3 known players in the space if you know them).
2. Fetch or screenshot at least 2-3 of the resulting current, real sites — not sites recalled from training data, actually retrieved this session.
3. Pull concrete, current traits from what you actually saw: a real layout choice, a real type treatment, a real motion pattern — not a paraphrase of what that company's site probably still looks like.

Collect 5-9 concrete references across the five lanes this way, and write the source URLs, dates viewed, and the traits you are borrowing. **Only fall back to an inferred board when the tools are genuinely unavailable in this session** (check the tool list, don't guess) or a specific fetch fails after a real attempt — never as a shortcut past a step that takes a few tool calls. When falling back, label it `inferred, not viewed` and say plainly that search/fetch tools were unavailable or failed; do not pretend you saw sources, and do not let "inferred" quietly become the default path in a session where it didn't have to be.

Reference board format:

```markdown
# Reference board

Created: <date>
Mode: <Persuade|Operate|Read|Experience>
Design read: <one-line read>
Dials: variance <n>, motion <n>, density <n>, art direction <n>
Sourcing: <viewed via search/fetch on <date> | inferred, tools unavailable | inferred, fetch failed after attempt>

## Quality bar
- <source or inferred reference>: <what sets the craft bar>

## Borrow
- Palette/material: <source> -> <trait, not copied pixels>
- Type/hierarchy: <source> -> <trait>
- Layout/composition: <source> -> <trait>
- Motion/interaction: <source> -> <trait>
- Asset language: <source> -> <trait>

## Avoid
- <category rut or anti-reference>

## Direction contract
- Thesis: <what this surface proves>
- First viewport: <composition and primary visual>
- System: <tokens, structure, motion, assets>
- Risk: <what could go wrong if overdone>
```

### Do not

- Do not ask the user for CSS values, color preferences, or font names unless the brand requires them.
- Do not default to a familiar category treatment just because the user gave no references.
- Do not treat a generated image or reference screenshot as a promise to copy. It is a quality bar and grammar source.
- Do not invent customer logos, metrics, quotes, or public proof while building a reference-led surface.
- Do not skip the search/fetch step because an inferred board is faster to write — if the tools are on the tool list this session, reaching for "inferred" without trying them first is the exact failure this file exists to close, not a neutral shortcut.

> In Maverloom: the board is the project's research board, filled lane by lane at step 3; `.tastemaker/reference-board.md`, `references/hero-guidelines.md` and the `inspo` MCP are the upstream skill's own file names and optional tool. The owner picks the direction at the gate, so a direction contract is a proposal per mockup, not a decision.

*Source: tastemaker (codeswithroh/tastemaker)*
