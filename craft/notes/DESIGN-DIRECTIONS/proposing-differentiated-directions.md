---
tags: [craft, design-directions]
summary: "the request is ambiguous and contrasting directions are needed: when to offer directions, what each must include, the school table, the different-rows rule"
---
Up: [[craft/DESIGN-DIRECTIONS]]

## Proposing differentiated directions

**When to trigger**:
- The request is genuinely ambiguous ("make something nice", "I don't know what style I want", "give me some directions")
- No design context exists, and the user can't or won't provide reference material
- The user explicitly asks "recommend a style" / "give me a few directions" / "pick a vibe"

**When to skip**:
- The user already provided a Figma / screenshots / brand reference → go straight to the main workflow
- The user stated a specific direction ("make an Apple-Silicon-style launch animation") → main workflow
- Small tweaks or explicit tool calls ("convert this HTML to PDF") → skip

### Mechanism: 3 differentiated directions, not 10 questions

Don't ask the user 10 generic taste questions. Instead, propose **3 design directions** that come from clearly different schools — so the contrast is visible and the choice is meaningful. Each direction must include:

- **A named designer or studio reference** (e.g., "Pentagram-style information architecture", not just "minimalist")
- **2–3 lines of why this direction fits the user's context**
- **Signature visual cues** (3–4 concrete details: color, typography, layout, motion)
- **Optional**: one famous touchstone work

### School library — pick 3 from different rows

| School | Vibe | Sample anchors | Best for |
|---|---|---|---|
| **Information architecture** | Rational, data-driven, restrained | Pentagram, Edward Tufte, Massimo Vignelli, Bloomberg Terminal | Safe / professional / B2B / data products |
| **Editorial / minimalist** | Whitespace, refined typography, quiet luxury | Kenya Hara (MUJI), Apple HIG, Dieter Rams, Aesop | Premium / high-end / quiet |
| **Modern tool / Builder SaaS** | Hairline detail, warm dark, single accent, monospace chips | Linear, Vercel, Raycast, Notion | Developer tools / B2B SaaS / AI tools / infra |
| **Motion / experimental** | Bold, generative, sensory | Field.io, Active Theory, Resn | Distinctive / launch films / brand moments |
| **Brutalist / raw** | Anti-design, honest, unpolished | Balenciaga, Are.na, Bloomberg Businessweek covers | Differentiated / confident / counter-culture |
| **Warm humanist** | Approachable, organic, hand-touched | Mailchimp (early), Stripe Press, Headspace | Lifestyle / education / approachable B2C / wellness |

No: **Hard rule**: never recommend 3 picks from the same row — the user can't tell them apart and the contrast that makes the choice meaningful collapses.

> In Maverloom: "main workflow" is the source's own build flow; here it means the next pipeline step. The pipeline writes five direction briefs, not three; the rule that carries over is that no two come from the same row.

*Source: web-design-engineer (ConardLi/garden-skills)*
