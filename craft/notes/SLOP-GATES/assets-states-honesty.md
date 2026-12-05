---
tags: [craft, slop-gates]
summary: "gates 40 to 47: real assets, app states, one visual DNA, charts, real content, no invented metrics"
---
Up: [[craft/SLOP-GATES]]

## Assets, states & honesty

40. **Not asset-empty.** Every section that calls for real photography has a real photo, every concept-driven section (mission, values, feature explainers) has an illustration, and icons are real fetched icons — not flat color blocks, emoji, or placeholders. All present in this pass, not deferred.
41. **Core app states are real.** Loading, empty, error, disabled, focus, hover, pressed, and success states exist for app screens. A dashboard or form that only looks good in the happy populated state is unfinished.
42. **Assets share one visual DNA.** Multiple icons/illustrations in a batch visibly belong to the same family (consistent stroke width, consistent color treatment), not independently sourced. One icon library per page — never two mixed.
43. **SVG assets pass `scripts/validate_assets.py`.** A malformed SVG (classically a `--` inside a comment) reads as normal text but renders broken in strict browsers — check by parsing, not by reading the source.
44. **Every chart/graph card has a caption, and its geometry was actually looked at.** A chart with axis labels but no title is still unlabeled — state what it shows in one line, and connect it to any related stats nearby. `validate_assets.py` only confirms well-formed XML; before shipping, render the chart and visually confirm the marks are internally consistent — a trend line spans the plotted range, bar heights reflect their labeled values, segments sum to a sensible whole.
45. **Interactive states exist.** Hover / `:focus-visible` / `:active` / disabled / loading states are specified, not left to browser defaults. Inputs specifically: border-width stays constant across states (state goes to color/outline/shadow, never `border-width` — it shifts layout); disabled is signalled by three channels (opacity + `cursor: not-allowed` + the native attribute), not opacity alone; input height matches adjacent button height.
46. **Real content, not lorem-ipsum-adjacent placeholders**, wherever the PRD gives enough to write real copy. "Lorem ipsum," "Sample text," and placeholder names ("Jane Doe," "Acme," "Nexus") read as unfinished even in a first draft.
47. **No invented metrics or fabricated proof.** Any quantitative claim — "10× faster," "trusted by 50,000+ teams," "+47% conversion," "99.9% uptime" — that the user didn't supply and the model made up to fill a stat-led layout or proof bar is slop the moment it's invented. Replace with a real number, an honest `—` + "metric to confirm" placeholder, or a section that doesn't need the proof slot. Same rule for testimonials, logos, and case-study counts.

> In Maverloom: `validate_assets.py` is the upstream skill's SVG well-formedness check; parse each SVG with any XML parser instead. Placeholders are allowed in mockups when labelled as such.

*Source: tastemaker (codeswithroh/tastemaker)*
