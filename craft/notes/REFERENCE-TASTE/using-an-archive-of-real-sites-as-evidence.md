---
tags: [craft, reference-taste]
summary: "when a reference-archive tool is connected: how few lookups to make, consensus as gravity to take a position on, never the exemplar's pixels or copy"
---
Up: [[craft/REFERENCE-TASTE]]

## Using an archive of real sites as evidence

### Budget discipline (the tool's own stated rule — respect it)

`inspo`'s own tool descriptions are explicit about this: **one `recommend` call, one or two `search_screens` calls, then `get_screen` (or the inline autopsy) on the 3-5 references actually kept is a complete study.** Results are re-read on every later turn in the same session, so a fourth or fifth search costs more context than it finds. Don't loop calling `search_screens` with minor filter tweaks hoping for a better hit — `get_filters` up front (zero-cost, returns every valid enum value) prevents most of the wasted calls that come from guessing at a filter value and getting a validation error.

- `detail: "concise"` or the default `"standard"` almost always suffices — only ask for `detail: "full"` (the fold-by-fold autopsy on every row, ~300 tokens each) when you will actually read all of them, per the tool's own guidance.
- `find_reference_components` is an index (cheap); only call `get_reference_jsx` on the one or two archetypes actually being built from, not every entry in the index.

1. **`mcp__inspo__recommend({ brief })`** — pass the same one-line design read `reference-intelligence.md` already asks you to state (surface type, audience, mood). One call returns: a macrostructure pick with rationale, a shortlist of runner-up macrostructures with real exemplar counts (`macrostructureCoverage`), 5 real exemplar sites with palette/fonts/autopsy, a suggested palette, and an **evidence packet** — the measured consensus for paper band (light/mid/dark), display-face class, and accent hue across the whole matching category, with outlier sites that break the consensus named explicitly.
2. **Write the evidence packet straight into `.tastemaker/reference-board.md`'s Quality bar section** — this is a stronger, citable version of what that section already asks for, now backed by a real measured number instead of an impression ("71% of 24 matching sites use a grotesk-sans display face; going with it" is a materially different claim than "this category tends toward sans-serif").
3. **Read the `note` field in the evidence packet as an instruction, not a trivia fact.** It reads something like *"the category's strongest pull is X — this is the gravity to take a position on, with it or against it, not a template to match."* That line is the tool's own version of this skill's anti-genericness stance: matching the consensus exactly is the generic choice; the reference board should say explicitly whether this build is going *with* the gravity or deliberately *against* it, and why.

### The non-negotiable rule: DNA, not pixels

Everything `inspo` returns is a **real, captured, third-party site** — real screenshots, real measured palettes, real copy in the autopsy text. The same rule `references/verbs/study.md` already states for any reference screenshot applies here without exception: **extract the reusable pattern (macrostructure, type pairing, spacing rhythm, color role, the *shape* of a hero) — never the specific pixels, never a specific site's exact copy or composition.** Two things follow directly:

- **Never reproduce a specific exemplar's headline, body copy, or exact layout verbatim.** The autopsy text describes what a real site's hero says — that's *their* copy, not a template to fill with a new brand name. Write this project's own copy per `references/copy-voice.md`, informed by the *pattern* (a Marquee hero is type-only with a mono dateline; that's a structural fact you can reuse) not the *words*.
- **The evidence packet's job is to prevent convergence, not cause it.** If every build in a category reaches for the same top exemplar's exact composition, `inspo` has been used backwards — as a template library instead of as evidence for an informed, sometimes deliberately contrarian, choice. The `note` field saying "this is the gravity to take a position on" is the tool telling you the same thing this skill's diversification engine exists to prevent.

### When `inspo` isn't connected — supahero.io as a manual fallback

supahero.io is a human-curated directory of real hero sections (Linear, Stripe, Raycast, Resend, Ramp, Figma, and hundreds more, each linking to the live site) — not an MCP, no structured data, just a fast way to browse to a specific real reference when `inspo` isn't available this session. It's narrower than `inspo` (hero sections only, no measured evidence, no palette/font extraction) but useful specifically for `references/hero-guidelines.md`'s mandatory "real reference check" — open 2-3 entries in the project's category, then study the live site the same way `inspo`'s exemplars are meant to be studied: extract the specific device or restraint, never the pixels or copy (same DNA-not-pixels rule as everywhere else in this file).

> In Maverloom: `inspo` is a third-party reference-archive MCP that may not be connected, and the numbered steps are its calls; `.tastemaker/reference-board.md` is the research board and the `references/...` files are the upstream skill's own. The DNA-not-pixels rule holds for any gallery or archive used at step 3.

*Source: tastemaker (codeswithroh/tastemaker)*
