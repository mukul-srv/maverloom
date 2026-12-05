---
tags: [craft, imagery-icons-perf]
summary: "colour or one-colour, glyphs, black marks"
---
Up: [[craft/IMAGERY-ICONS-PERF]]

## Which icon, and the violet rule

- Brand or file type: the colour icon, from the curated list first (`logos`), a `si` mark only where the list says so.
- Interface glyphs (search, arrow, check, a feature point): `ui:` only, never a second line set. A glyph is an inline svg and takes the text colour.
- One-colour is better in a row of customer logos, in footer social links, and where a brand has no colour version.
  A multi-tone mark keeps its detail in one colour: its paper-coloured parts are cut out of the silhouette instead of filling solid.
- Black marks (GitHub, Apple, X) carry `ic-ink`: icon.css turns them white on a dark ground. A wordmark-only logo (Stripe, NVIDIA, Go)
  carries `ic-wide`: a wide tile.
- Light marks that vanish on a light tile are not in the list (Wise, Klarna were dropped for it).

### The violet rule (a judgement, stated)

"Never violet or lavender" is a rule for the page's own design. A third-party logo is its owner's mark and is not
recoloured, but a block of violet breaks the palette. By the share of coloured fills that are violet (deep navy is not violet):

- Half or more (Stripe, Twitch, Google Forms, Terraform, Datadog, ClickUp, Loom, Kotlin, C#, .NET, Bootstrap, ESLint ...): flagged
  `[violet]`. A tool the product really works with keeps its own colours (without it the mark
  prints in the text colour, and a grey stand-in of a known logo is a fault). The violet ban covers the page's
  palette, never a third-party logo; one colour only for a row of customer logos.
- Under half (Figma 20%, Google Drive 14%): printed as drawn; the real logo is what makes the page look official.

> In Maverloom: the violet ban is house style and never recolours a third-party logo either way; `ic-ink`, `ic-wide` and `[violet]` are the source's class names and flag.

*Source: taste-skill (Leonxlnx/taste-skill)*
