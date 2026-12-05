---
tags: [craft, slop-gates]
summary: "gates 35 to 39: emoji icons, mono body, headline line-height, italics, family count"
---
Up: [[craft/SLOP-GATES]]

## Typography

35. **No emoji as icons.** Emoji standing in for icons in a "real" product UI is an instant tell. Use the mood's fetched Iconify set, a built SVG, or lead with the visual.
36. **Body copy is not set in a monospace face.** Mono/semi-mono for paragraph text reads as "developer template." Reserve mono for code, data, timestamps, and short technical labels. Holds even for a technical mood — see the note in `references/style-tokens.md`.
37. **Headline line-height is tightened but never below its floor.** Tighten as size grows, but 1.0 is the floor for a bold, large-clamp display headline — below it (e.g. 0.87), descenders and punctuation touch the line below. Verify visually at the actual weight/size, not by reading the CSS number. (For non-Latin scripts, the floor is higher — see `references/style-tokens.md`'s Non-Latin section.)
38. **No italic headers.** Headings and display type are roman (`font-style: normal`). An italicized emphasis word inside an upright heading (`Built to <em>think</em>`) is one of the most reliable AI tells; so is an all-italic display face. Carry emphasis with weight, accent color, or a drawn underline. Italic survives only as body-copy emphasis inside running paragraphs.
39. **At most three font families on the page.** Display + body + at most one outlier (wordmark / hero stat / pull quote), and the outlier appears in at most two slots. Same family at different weights counts once. A fourth family — or an outlier used as a third body font — is slop.

> In Maverloom: the italic-header and family-count rules are upstream house looks; type choices come from the concept, and these gates flag a reflex, not a deliberate choice. The 'fetched Iconify set' is the upstream default; icons are saved into the project. The `references/...` files, `scripts/...` and `.tastemaker/...` paths a gate cites are the upstream skill's own and are not carried here; apply the rule the gate states.

*Source: tastemaker (codeswithroh/tastemaker)*
