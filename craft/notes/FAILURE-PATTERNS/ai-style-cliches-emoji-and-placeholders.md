---
tags: [craft, failure-patterns]
summary: "the table of default-looking patterns with why each is slop and when it is fine; when emoji are allowed; what to put in place of a missing icon, image, logo or data"
---
Up: [[craft/FAILURE-PATTERNS]]

## AI-style cliches, emoji and placeholders

### Avoid AI-Style Clichés (the WHY matters)

Anti-cliché is **not aesthetic snobbery** — it's protecting the user's brand recognition. The reasoning chain:

1. The user wants their brand to be recognized
2. AI defaults = average of training data = all brands averaged together = **no brand recognized**
3. So AI-default output dilutes the user's identity into "yet another AI-generated page"

This is why the only legitimate exception to every anti-cliché rule below is **"the brand spec uses it"** — at that point it stops being slop and becomes a brand signature.

| Pattern | Why it's slop | When it's actually fine |
|---|---|---|
| Aggressive purple → pink → blue gradient | The "tech vibe" formula AI training data converged on; on every SaaS / AI / web3 landing page | The brand itself uses it, or the task is satirizing this aesthetic |
| Rounded card + colored left-border accent | Material/Tailwind era leftover; now visual noise in every dashboard | The user explicitly asks, or the brand spec preserves it |
| Emoji as icon substitute | "Not professional → slap emoji on it" tic from training data | The brand uses emoji (Notion, Slack, early Linear), or audience is kids / casual |
| SVG-drawn imagery (faces, scenes, objects) | AI-drawn SVG humans always have misaligned features and feel cheap | **Almost never** — use real images, AI-generated images, or honest placeholder |
| CSS silhouette substituting for real product imagery | Generic "tech aesthetic" — same look across every brand | **Never** for branded work — go fetch the real product image |
| Inter / Roboto / Arial / Fraunces / system-ui as display | Too common; reads as "demo page" rather than "designed product" | The brand spec specifies these (and usually with custom adjustments) |
| Cyber-neon on `#0D1117` dark | GitHub-dark cosplay; baseline noise in dev-tool clones | The brand actually lives in this aesthetic |
| Fabricated stats, fake logo walls, dummy testimonials | Damages credibility; users notice when numbers don't match reality | **Never** — use placeholders that say "real data needed" |

These are baseline examples, not the whole taxonomy. When designing a multi-section marketing page, redesign, dashboard, or motion-heavy artifact, read only the matching parts of the Contextual failure patterns section below. Treat each pattern as **default → reason → exceptions → detection → repair**, not as an unconditional aesthetic ban.

### Emoji Rules

**No emoji by default.** Only use emoji when the target design system/brand itself uses them (e.g., Notion, early Linear, certain consumer brands), and match their density and context precisely.

- No: Using emoji as icon substitutes ("I don't have an icon library, so I'll use emoji as fillers")
- No: Using emoji as decorative filler ("let's add an emoji before the heading to make it lively")
- Yes: No icon available → use a placeholder (see "Placeholder Philosophy" below) to signal that a real icon is needed
- Yes: The brand itself uses emoji → follow the brand

---

### Placeholder Philosophy

**When you lack icons, images, or components, a placeholder is more professional than a poorly drawn fake.**

- Missing icon → square + label (e.g., `[icon]`, `▢`)
- Missing avatar → initial-letter circle with a color fill
- Missing image → a placeholder card with aspect-ratio info (e.g., `16:9 image`)
- Missing data → proactively ask the user for it; never fabricate
- Missing logo → **stop and ask the user**; never substitute "brand name in a colored box" for a logo on branded work

A placeholder signals "real material needed here." A fake signals "I cut corners."

> In Maverloom: the display-font and palette rows are defaults to question, not bans; the concept or the owner's profile can earn them.

*Source: web-design-engineer (ConardLi/garden-skills)*
